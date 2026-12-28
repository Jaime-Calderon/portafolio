import { ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { bookingDemoData, type BookingMethod } from '../../../content/index.ts'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { RankedBars, SegmentedBar, StatTile } from '../charts.tsx'
import { ColumnChart } from '../ColumnChart.tsx'
import { relativeChange } from '../demo-shared.ts'
import { balanceOf, services, useBookingFormat, type Appointment, type Payment } from './booking-model.ts'

interface BookingMoneyProps {
  appointments: readonly Appointment[]
  payments: readonly Payment[]
  goTo: (step: number) => void
}

const dayTotal = (day: Record<BookingMethod, number>) => day.online + day.cash + day.card + day.transfer

/** Tu dinero: lo cobrado hoy y en 7 días, cómo te pagan y lo que viene en tus próximas citas. */
export function BookingMoney({ appointments, payments, goTo }: BookingMoneyProps) {
  const t = useContent().demos.apps.booking
  const { money, compactMoney, percent, signedPercent } = useFormatters()
  const f = useBookingFormat()
  const { pastDays, previousWeek, noShows } = bookingDemoData

  // ─── Cobrado hoy y en la semana ───
  const today = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const week = pastDays.reduce((sum, day) => sum + dayTotal(day), 0) + today
  const ratio = relativeChange(week, previousWeek)
  const fromDemo = payments.some((payment) => !payment.id.startsWith('seed'))

  // ─── Gráficas: cobrado por día y cómo te pagan ───
  const chartData = [...pastDays.map(dayTotal), today].map((value, index) => {
    const offset = index - pastDays.length
    return { key: offset, label: f.dayName(offset), value, valueText: money(value) }
  })

  const byMethod = (method: BookingMethod) =>
    pastDays.reduce((sum, day) => sum + day[method], 0) +
    payments.filter((payment) => payment.method === method).reduce((sum, payment) => sum + payment.amount, 0)
  // Tres grupos, como los tres colores de gráfica validados: tarjeta y transferencia caen al banco.
  const segments = [
    { key: 'online', label: t.methodGroups.online, value: byMethod('online'), colorClass: 'bg-chart-1' },
    { key: 'cash', label: t.methodGroups.cash, value: byMethod('cash'), colorClass: 'bg-chart-2' },
    {
      key: 'cardTransfer',
      label: t.methodGroups.cardTransfer,
      value: byMethod('card') + byMethod('transfer'),
      colorClass: 'bg-chart-3',
    },
  ].map((segment) => ({
    ...segment,
    valueText: money(segment.value),
    shareText: percent(week > 0 ? segment.value / week : 0),
  }))

  // ─── Lo que falta por cobrar en las próximas citas ───
  const upcoming = appointments.filter((appointment) => appointment.status === 'booked')
  const cashUpcoming = upcoming.filter((appointment) => !appointment.withPackage)
  const pending = cashUpcoming.reduce((sum, appointment) => sum + balanceOf(appointment), 0)
  const pendingCount = cashUpcoming.filter((appointment) => balanceOf(appointment) > 0).length
  const paidAhead = cashUpcoming.reduce((sum, appointment) => sum + appointment.paid, 0)
  const packageCount = upcoming.length - cashUpcoming.length

  // ─── Servicios más reservados ───
  const ranked = services
    .map((service, index) => {
      const count = upcoming.filter((appointment) => appointment.service === index).length
      return {
        key: `servicio-${index}`,
        label: t.services[index] ?? '',
        detail: t.bookingsCount(count),
        value: count * service.price,
        valueText: money(count * service.price),
      }
    })
    .sort((a, b) => b.value - a.value)

  // ─── Citas en las que no llegó el cliente ───
  const lost = appointments.filter((appointment) => appointment.status === 'noShow')
  const noShowCount = noShows.count + lost.length
  const kept = noShows.kept + lost.reduce((sum, appointment) => sum + appointment.paid, 0)

  return (
    <div className="space-y-6">
      {/* ─── Título ─── */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="text-lg font-bold text-ink">{t.moneyTitle}</h3>
        <p className="text-sm text-muted">{t.moneySubtitle}</p>
      </div>

      {/* ─── Cobrado hoy y totales de la semana ─── */}
      <div>
        <StatTile hero label={t.collectedToday} value={money(today)} detail={t.paymentsCount(payments.length)} />
        {fromDemo ? (
          <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            <Check aria-hidden="true" className="size-4 shrink-0" />
            {t.includesDemo}
          </p>
        ) : (
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            {t.missingDemo}
            <button
              type="button"
              onClick={() => goTo(0)}
              className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
            >
              {t.goToBook}
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </button>
          </p>
        )}
        <div className="mt-4 grid gap-3 @lg:grid-cols-3">
          <StatTile
            label={t.last7}
            value={money(week)}
            delta={{ ratio, text: signedPercent(ratio), against: t.vsPrevious }}
          />
          <StatTile label={t.pendingTitle} value={money(pending)} detail={t.pendingDetail(pendingCount)} />
          <StatTile label={t.paidAheadTitle} value={money(paidAhead)} detail={t.paidAheadDetail(packageCount)} />
        </div>
      </div>

      {/* ─── Cobrado por día y cómo te pagan ─── */}
      <div className="grid gap-6 @2xl:grid-cols-[minmax(0,1fr)_16rem]">
        <ColumnChart
          title={t.chartTitle}
          axisLabel={t.chartAxis}
          valueLabel={t.collected}
          data={chartData}
          formatTick={compactMoney}
          peakLabel={t.peak}
          showTableLabel={t.showTable}
          showChartLabel={t.showChart}
        />
        <section className="min-w-0">
          <h4 className="font-semibold text-ink">{t.methodsTitle}</h4>
          <div className="mt-3">
            <SegmentedBar segments={segments} />
          </div>
        </section>
      </div>

      {/* ─── Servicios más reservados y faltas ─── */}
      <div className="grid gap-6 @2xl:grid-cols-[minmax(0,1fr)_16rem]">
        <section className="min-w-0">
          <h4 className="font-semibold text-ink">{t.servicesTitle}</h4>
          <div className="mt-3">
            <RankedBars items={ranked} />
          </div>
        </section>
        <section className="rounded-xl bg-surface-muted p-4 @2xl:self-start">
          <p className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
            <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
            {t.noShowsNote(noShowCount, money(kept))}
          </p>
        </section>
      </div>
    </div>
  )
}
