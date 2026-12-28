import { AlertTriangle, CheckCheck, CheckCircle2, Lock, MessageCircle, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { posDemoData } from '../../../content/index.ts'
import type { CashMovementType } from '../../../content/index.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { SegmentedBar, StatTile } from '../charts.tsx'
import { demoButton, demoField, useFormatters } from '../demo-shared.ts'
import { paymentMethods, withDemo } from './pos-model.ts'
import type { CashMovement, LogEvent, Recorded } from './pos-model.ts'

const methodColors = { cash: 'bg-chart-1', card: 'bg-chart-2', transfer: 'bg-chart-3' } as const

/** Cuántos renglones de la bitácora se muestran. */
const LOG_LIMIT = 6

interface PosShiftCutProps {
  recorded: Recorded
  movements: readonly CashMovement[]
  log: readonly LogEvent[]
  counted: string
  closed: boolean
  onCount: (value: string) => void
  onAddMovement: (movement: CashMovement) => void
  onClose: (difference: number) => void
  onReopen: () => void
}

/**
 * Corte de caja del turno, como el de la pantalla de Finanzas: se calcula en vivo con
 * lo que pasa en el turno y, al cerrarlo, se manda por WhatsApp a quien es dueño.
 */
export function PosShiftCut({
  recorded,
  movements,
  log,
  counted,
  closed,
  onCount,
  onAddMovement,
  onClose,
  onReopen,
}: PosShiftCutProps) {
  const t = useContent().demos.apps.pos
  const { money, signedMoney, number, percent } = useFormatters()
  const [movementType, setMovementType] = useState<CashMovementType>('out')
  const [amount, setAmount] = useState('')
  const [concept, setConcept] = useState('')

  // ─── Cuentas del turno ───
  const { openingCash, shift } = posDemoData
  const totals = withDemo(posDemoData.stats.shift, recorded)
  const methods = {
    cash: shift.methods.cash + recorded.methods.cash,
    card: shift.methods.card + recorded.methods.card,
    transfer: shift.methods.transfer + recorded.methods.transfer,
  }
  // Primero lo más reciente: lo de la demo y luego lo que ya traía el turno.
  const allMovements = [
    ...[...movements].reverse().map((movement) => ({ ...movement, by: t.you })),
    ...[...t.baseMovements].reverse(),
  ]
  const cashIn = allMovements.filter((item) => item.type === 'in').reduce((sum, item) => sum + item.amount, 0)
  const cashOut = allMovements.filter((item) => item.type === 'out').reduce((sum, item) => sum + item.amount, 0)
  const netTotal = totals.sales - cashOut + cashIn
  const expected = openingCash + methods.cash + cashIn - cashOut
  const countedValue = counted.trim() === '' ? null : Number(counted)
  const difference = countedValue === null || Number.isNaN(countedValue) ? null : countedValue - expected
  const averageTicket = Math.round(totals.sales / totals.orders)
  const perGuest = Math.round(totals.sales / totals.guests)

  // ─── Textos de la diferencia y de la bitácora ───
  const differenceText = (value: number) =>
    value === 0 ? t.balanced : value > 0 ? t.over(money(value)) : t.short(money(-value))

  const logText = (event: LogEvent) => {
    switch (event.kind) {
      case 'sent':
        return t.logSent(t.tableName(event.table))
      case 'paid':
        return t.logPaid(t.tableName(event.table), money(event.amount), t.methods[event.method])
      case 'movement':
        return t.logMovement(t.movementTypes[event.movement.type], money(event.movement.amount), event.movement.concept)
      case 'closed':
        return t.logClosed(signedMoney(event.difference))
    }
  }
  const logRows = [
    ...[...log].reverse().map((event, index) => ({ key: `demo-${log.length - index}`, time: t.justNow, text: logText(event) })),
    ...t.baseLog.map((entry, index) => ({ key: `base-${index}`, time: entry.time, text: entry.text })),
  ].slice(0, LOG_LIMIT)

  // ─── Movimientos de efectivo ───
  const amountValue = Number(amount)
  const canAddMovement = amountValue > 0 && concept.trim() !== ''
  const addMovement = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canAddMovement) return
    onAddMovement({ type: movementType, amount: Math.round(amountValue), concept: concept.trim() })
    setAmount('')
    setConcept('')
  }

  // ─── Tarjetas y arqueo ───
  const tiles = [
    { label: t.sales, value: money(totals.sales) },
    { label: t.ordersPaid, value: number(totals.orders), detail: t.cancelled(shift.cancelled) },
    { label: t.averageTicket, value: money(averageTicket) },
    { label: t.tips, value: money(totals.tips) },
    { label: t.guests, value: number(totals.guests), detail: t.perGuest(money(perGuest)) },
    { label: t.discounts, value: money(shift.discounts) },
  ]

  const drawerRows = [
    { label: t.openingCash, value: money(openingCash) },
    { label: t.cashSales, value: money(methods.cash) },
    { label: t.cashIn, value: `+${money(cashIn)}` },
    { label: t.cashOut, value: `−${money(cashOut)}` },
  ]

  // ─── Resumen por WhatsApp ───
  // Mensaje que recibe quien es dueño al cerrar el turno (los * de WhatsApp se muestran en negritas).
  const whatsappLines: { text: string; bold?: boolean; gap?: boolean }[] = [
    { text: t.whatsappHeader, bold: true },
    { text: t.openedAt(t.openingTime, t.openedBy, money(openingCash)) },
    { text: `${t.netTotal}: ${money(netTotal)}`, bold: true, gap: true },
    { text: `${t.sales}: ${money(totals.sales)} · ${t.tips}: ${money(totals.tips)}` },
    { text: paymentMethods.map((method) => `${t.methods[method]}: ${money(methods[method])}`).join(' · ') },
    { text: t.whatsappOrders(totals.orders, shift.cancelled, money(averageTicket)) },
    { text: `${t.discounts}: ${money(shift.discounts)}` },
    { text: `${t.guests}: ${number(totals.guests)} (${t.perGuest(money(perGuest))})` },
    { text: t.drawerTitle, bold: true, gap: true },
    { text: `${t.openingCash}: ${money(openingCash)} · ${t.cashSales}: ${money(methods.cash)}` },
    { text: `${t.cashIn}: ${money(cashIn)} · ${t.cashOut}: ${money(cashOut)}` },
    {
      text: `${t.expectedCash}: ${money(expected)} · ${t.countedCash}: ${money(countedValue ?? 0)}`,
    },
    { text: `${t.difference}: ${differenceText(difference ?? 0)}`, bold: true },
    { text: t.movementsTitle, bold: true, gap: true },
    ...allMovements.map((item) => ({
      text: `• ${t.movementTypes[item.type]} ${money(item.amount)}: ${item.concept} (${item.by})`,
    })),
  ]

  return (
    <div>
      {/* ─── Estado del turno: abierto o cerrado ─── */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
            closed
              ? 'border border-line bg-surface-muted text-ink-soft'
              : 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200',
          )}
        >
          {closed ? (
            <Lock aria-hidden="true" className="size-3.5" />
          ) : (
            <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
          )}
          {closed ? t.shiftClosed : `${t.shiftOpen} · ${t.live}`}
        </span>
        <p className="text-sm text-muted">{t.openedAt(t.openingTime, t.openedBy, money(openingCash))}</p>
      </div>

      {/* ─── Total neto ─── */}
      <div className="mt-5">
        <p className="text-sm font-medium text-muted">{t.netTotal}</p>
        <p className="mt-1 text-5xl font-bold tracking-tight text-ink">{money(netTotal)}</p>
        <p className="mt-2 text-sm text-muted">{t.netTotalDetail(money(totals.sales), money(cashOut), money(cashIn))}</p>
      </div>

      {/* ─── Tarjetas del turno ─── */}
      <div className="mt-5 grid grid-cols-2 gap-3 @xl:grid-cols-3">
        {tiles.map((tile) => (
          <StatTile key={tile.label} label={tile.label} value={tile.value} detail={tile.detail} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 @2xl:grid-cols-2">
        <div className="min-w-0 space-y-6">
          {/* ─── Ventas por forma de pago ─── */}
          <section>
            <h4 className="font-semibold text-ink">{t.byMethod}</h4>
            <div className="mt-3">
              <SegmentedBar
                segments={paymentMethods.map((method) => ({
                  key: method,
                  label: t.methods[method],
                  value: methods[method],
                  valueText: money(methods[method]),
                  shareText: percent(methods[method] / totals.sales),
                  colorClass: methodColors[method],
                }))}
              />
            </div>
          </section>

          {/* ─── Bitácora del turno ─── */}
          <section>
            <h4 className="font-semibold text-ink">{t.logTitle}</h4>
            <ol className="mt-3 space-y-2.5 border-l-2 border-line pl-4">
              {logRows.map((row) => (
                <li key={row.key} className="relative text-sm">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute top-1.5 -left-[1.3rem] size-2 rounded-full ring-4 ring-surface',
                      row.key.startsWith('demo') ? 'bg-accent' : 'bg-line-strong',
                    )}
                  />
                  <span className="block text-xs font-semibold text-muted">{row.time}</span>
                  <span className="text-ink-soft">{row.text}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="min-w-0 space-y-6">
          {/* ─── Entradas y salidas de efectivo ─── */}
          <section>
            <h4 className="font-semibold text-ink">{t.movementsTitle}</h4>
            <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
              {allMovements.map((item, index) => (
                <li key={`${item.concept}-${index}`} className="flex items-center gap-3 px-3 py-2 text-sm">
                  <span className="min-w-0 flex-1">
                    <span className="block text-ink">{item.concept}</span>
                    <span className="block text-xs text-muted">
                      {t.movementTypes[item.type]} · {item.by}
                    </span>
                  </span>
                  <span className="font-semibold text-ink tabular-nums">
                    {item.type === 'in' ? '+' : '−'}
                    {money(item.amount)}
                  </span>
                </li>
              ))}
            </ul>
            {!closed && (
            <form onSubmit={addMovement} className="mt-3 space-y-2 rounded-xl bg-surface-muted p-3">
              <fieldset>
                <legend className="sr-only">{t.movementsTitle}</legend>
                <div className="flex flex-wrap gap-2">
                  {(['out', 'in'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={movementType === type}
                      onClick={() => setMovementType(type)}
                      className={cn(demoButton.chip, movementType === type ? demoButton.chipOn : demoButton.chipOff)}
                    >
                      {t.movementTypes[type]}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
                <label className="text-xs font-semibold text-muted">
                  {t.amountLabel}
                  <input
                    type="number"
                    inputMode="numeric"
                    min="1"
                    step="1"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    placeholder="$"
                    className={demoField}
                  />
                </label>
                <label className="text-xs font-semibold text-muted">
                  {t.conceptLabel}
                  <input
                    type="text"
                    maxLength={60}
                    value={concept}
                    onChange={(event) => setConcept(event.target.value)}
                    placeholder={t.conceptPlaceholder}
                    className={demoField}
                  />
                </label>
              </div>
              <button type="submit" disabled={!canAddMovement} className={cn(demoButton.secondary, 'w-full py-2')}>
                {t.addMovement}
              </button>
            </form>
            )}
          </section>

          {/* ─── Arqueo: lo que debe haber en caja contra lo contado ─── */}
          <section className="rounded-xl border border-line p-4">
            <h4 className="font-semibold text-ink">{t.drawerTitle}</h4>
            <dl className="mt-3 space-y-1.5 text-sm">
              {drawerRows.map((row) => (
                <div key={row.label} className="flex justify-between gap-3">
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="text-ink tabular-nums">{row.value}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-3 border-t border-line pt-2 font-semibold">
                <dt className="text-ink">{t.expectedCash}</dt>
                <dd className="text-ink tabular-nums">{money(expected)}</dd>
              </div>
            </dl>
            <div className="mt-3 flex flex-wrap items-end gap-2">
              <label className="min-w-36 flex-1 text-xs font-semibold text-muted">
                {t.countedCash}
                <input
                  type="number"
                  inputMode="numeric"
                  min="0"
                  step="1"
                  value={counted}
                  disabled={closed}
                  onChange={(event) => onCount(event.target.value)}
                  placeholder={t.countPlaceholder}
                  className={demoField}
                />
              </label>
              <button
                type="button"
                disabled={closed}
                onClick={() => onCount(String(expected - 20))}
                className={cn(demoButton.secondary, 'py-2')}
              >
                {t.countForMe}
              </button>
            </div>
            {difference !== null && (
              <p
                className={cn(
                  'mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold',
                  difference === 0 && 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200',
                  difference > 0 && 'bg-amber-500/15 text-amber-800 dark:text-amber-200',
                  difference < 0 && 'bg-rose-500/15 text-rose-800 dark:text-rose-200',
                )}
              >
                {difference === 0 ? (
                  <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
                ) : (
                  <AlertTriangle aria-hidden="true" className="size-4 shrink-0" />
                )}
                {t.difference}: {differenceText(difference)}
              </p>
            )}
          </section>

          {/* ─── Cerrar el turno y mensaje por WhatsApp ─── */}
          {closed ? (
            <section>
              <h4 className="flex items-center gap-2 font-semibold text-ink">
                <MessageCircle aria-hidden="true" className="size-4 text-emerald-600 dark:text-emerald-400" />
                {t.whatsappTitle}
              </h4>
              <div className="mt-3 rounded-2xl bg-surface-muted p-3">
                <div className="max-w-sm rounded-2xl rounded-tl-sm bg-emerald-50 px-3.5 py-3 text-[0.8rem] leading-relaxed text-emerald-950 shadow-sm motion-safe:animate-fade-up dark:bg-emerald-950/60 dark:text-emerald-50">
                  {whatsappLines.map((line, index) => (
                    <p key={index} className={cn(line.gap && 'mt-2', line.bold && 'font-bold')}>
                      {line.text}
                    </p>
                  ))}
                  <p className="mt-1 flex justify-end text-emerald-700 dark:text-emerald-300">
                    <CheckCheck aria-hidden="true" className="size-4" />
                  </p>
                </div>
              </div>
              <button type="button" onClick={onReopen} className={cn(demoButton.secondary, 'mt-3')}>
                <RotateCcw aria-hidden="true" className="size-4" />
                {t.reopenShift}
              </button>
            </section>
          ) : (
            <div>
              <button
                type="button"
                disabled={difference === null}
                onClick={() => onClose(difference ?? 0)}
                className={cn(demoButton.primary, 'w-full py-3')}
              >
                <Lock aria-hidden="true" className="size-4" />
                {t.closeShift}
              </button>
              {difference === null && <p className="mt-2 text-center text-xs text-muted">{t.closeNeedsCount}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
