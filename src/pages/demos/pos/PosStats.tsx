import { ArrowRight, Check, Clock, Coins, Download, FileText, Lightbulb, Star, TrendingDown } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { posDemoData, type PosStatsPeriod } from '../../../content/index.ts'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { RankedBars, StatTile } from '../charts.tsx'
import { ColumnChart } from '../ColumnChart.tsx'
import { demoButton, relativeChange } from '../demo-shared.ts'
import { withDemo, type ProductSales, type Recorded } from './pos-model.ts'
import { PosProducts } from './PosProducts.tsx'

const PERIODS: readonly PosStatsPeriod[] = ['shift', 'week', 'month']

interface PosStatsProps {
  recorded: Recorded
  goTo: (step: number) => void
}

/** Estadísticas como las de la pantalla de Estadísticas: ventas en el tiempo, productos y meseros. */
export function PosStats({ recorded, goTo }: PosStatsProps) {
  const t = useContent().demos.apps.pos
  const { money, compactMoney, number, percent, signedPercent } = useFormatters()
  const [period, setPeriod] = useState<PosStatsPeriod>('shift')
  const [pdfRequested, setPdfRequested] = useState(false)

  // ─── Números del periodo elegido ───
  const periodText = t.periods[period]
  const data = withDemo(posDemoData.stats[period], recorded)
  const { previous } = data
  const delta = (current: number, before: number) => {
    const ratio = relativeChange(current, before)
    return { ratio, text: signedPercent(ratio), against: periodText.previous }
  }
  const averageTicket = data.sales / data.orders
  const previousTicket = previous.sales / previous.orders

  // ─── Gráfica de ventas ───
  const keyLabel = (key: number) =>
    period === 'shift' ? t.hourLabel(key) : period === 'week' ? (t.weekdays[key] ?? '') : t.weekLabel(key)
  const chartData = data.series.map((point) => ({
    key: point.key,
    label: keyLabel(point.key),
    value: point.sales,
    valueText: money(point.sales),
  }))
  const peakPoint = data.series.reduce((best, point) => (point.sales > best.sales ? point : best))

  // ─── Platillos ───
  const menu = t.categories.flatMap((group) => group.items)
  const totalPieces = menu.reduce((sum, item) => sum + (data.pieces[item.id] ?? 0), 0)
  const products: ProductSales[] = menu.map((item) => {
    const pieces = data.pieces[item.id] ?? 0
    return { id: item.id, name: item.name, pieces, revenue: pieces * item.price, share: pieces / totalPieces }
  })
  const star = [...products].sort((a, b) => b.pieces - a.pieces)[0]
  const earner = [...products].sort((a, b) => b.revenue - a.revenue)[0]
  const low = [...products].sort((a, b) => a.pieces - b.pieces)[0]

  // ─── Meseros ───
  const waiters = [
    ...data.waiters.map((waiter, index) => ({
      key: `waiter-${index}`,
      label: t.waiterName(index + 1),
      detail: t.checksCount(number(waiter.checks)),
      value: waiter.sales,
      valueText: money(waiter.sales),
    })),
    ...(recorded.checks > 0
      ? [
          {
            key: 'you',
            label: t.you,
            detail: t.checksCount(number(recorded.checks)),
            value: recorded.sales,
            valueText: money(recorded.sales),
          },
        ]
      : []),
  ].sort((a, b) => b.value - a.value)

  // ─── Conclusiones automáticas ───
  const insights: { key: string; icon: ReactNode; text: string }[] = [
    {
      key: 'peak',
      icon: <Clock aria-hidden="true" className="size-4" />,
      text: t.insightPeak[period](peakPoint.key, money(peakPoint.sales)),
    },
  ]
  if (star && earner && star.id === earner.id) {
    insights.push({
      key: 'star',
      icon: <Star aria-hidden="true" className="size-4" />,
      text: t.insightStarEarner(star.name, money(star.revenue)),
    })
  } else if (star && earner) {
    insights.push(
      {
        key: 'star',
        icon: <Star aria-hidden="true" className="size-4" />,
        text: t.insightStar(star.name, percent(star.share)),
      },
      {
        key: 'earner',
        icon: <Coins aria-hidden="true" className="size-4" />,
        text: t.insightEarner(earner.name, money(earner.revenue)),
      },
    )
  }
  if (low) {
    insights.push({
      key: 'low',
      icon: <TrendingDown aria-hidden="true" className="size-4" />,
      text: t.insightLow(low.name, number(low.pieces)),
    })
  }

  const tiles = [
    { label: t.averageTicket, value: money(Math.round(averageTicket)), delta: delta(averageTicket, previousTicket) },
    { label: t.ordersPaid, value: number(data.orders), delta: delta(data.orders, previous.orders) },
    { label: t.guests, value: number(data.guests), delta: delta(data.guests, previous.guests) },
  ]

  return (
    <div className="space-y-6">
      {/* ─── Periodo: turno, semana o mes ─── */}
      <fieldset>
        <legend className="sr-only">{t.periodsLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {PERIODS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={period === option}
              onClick={() => setPeriod(option)}
              className={cn(demoButton.chip, period === option ? demoButton.chipOn : demoButton.chipOff)}
            >
              {t.periods[option].label}
            </button>
          ))}
        </div>
      </fieldset>

      {/* ─── Ventas y tarjetas del periodo ─── */}
      <div>
        <StatTile hero label={t.sales} value={money(data.sales)} delta={delta(data.sales, previous.sales)} />
        <div className="mt-4 grid grid-cols-2 gap-3 @lg:grid-cols-3 [&>*:last-child]:col-span-2 @lg:[&>*:last-child]:col-span-1">
          {tiles.map((tile) => (
            <StatTile key={tile.label} label={tile.label} value={tile.value} delta={tile.delta} />
          ))}
        </div>
        {recorded.checks > 0 ? (
          <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            <Check aria-hidden="true" className="size-4 shrink-0" />
            {t.includesDemo}
          </p>
        ) : (
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            {t.missingDemo}
            <button
              type="button"
              onClick={() => goTo(2)}
              className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
            >
              {t.goToPayment}
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </button>
          </p>
        )}
      </div>

      {/* ─── Ventas por hora, día o semana, y conclusiones ─── */}
      <div className="grid gap-6 @2xl:grid-cols-[minmax(0,1fr)_14rem]">
        <ColumnChart
          key={period}
          title={periodText.chartTitle}
          axisLabel={periodText.axis}
          valueLabel={t.sales}
          data={chartData}
          formatTick={compactMoney}
          peakLabel={t.peak}
          showTableLabel={t.showTable}
          showChartLabel={t.showChart}
        />
        <section className="rounded-xl bg-surface-muted p-4 @2xl:self-start">
          <h4 className="flex items-center gap-2 font-semibold text-ink">
            <Lightbulb aria-hidden="true" className="size-4 text-accent" />
            {t.insightsTitle}
          </h4>
          <ul className="mt-3 space-y-3 text-sm leading-relaxed text-ink-soft">
            {insights.map((insight) => (
              <li key={insight.key} className="flex gap-2.5">
                <span className="mt-0.5 shrink-0 text-accent">{insight.icon}</span>
                {insight.text}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* ─── Platillos y meseros ─── */}
      <div className="grid gap-6 @2xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <PosProducts products={products} />

        <section className="min-w-0">
          <h4 className="font-semibold text-ink">{t.waitersTitle}</h4>
          <div className="mt-3">
            <RankedBars items={waiters} />
          </div>
        </section>
      </div>

      {/* ─── Reportes en PDF ─── */}
      <section className="rounded-xl border border-dashed border-line-strong p-4">
        <h4 className="flex items-center gap-2 font-semibold text-ink">
          <FileText aria-hidden="true" className="size-4 text-accent" />
          {t.pdfTitle}
        </h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {t.pdfOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setPdfRequested(true)}
              className={cn(demoButton.secondary, 'py-2')}
            >
              <Download aria-hidden="true" className="size-4" />
              {option}
            </button>
          ))}
        </div>
        <output className="mt-2 block min-h-5 text-sm text-muted">{pdfRequested ? t.pdfNote : ''}</output>
      </section>
    </div>
  )
}
