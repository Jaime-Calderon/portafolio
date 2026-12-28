import { AlertTriangle, CheckCircle2, Lock, RotateCcw } from 'lucide-react'
import { posDemoData } from '../../../content/index.ts'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { SegmentedBar, StatTile } from '../charts.tsx'
import { demoButton, demoField } from '../demo-shared.ts'
import { paymentMethods, shiftCut, type CashMovement, type LogEvent, type Recorded } from './pos-model.ts'
import { PosMovements } from './PosMovements.tsx'
import { PosShiftMessage } from './PosShiftMessage.tsx'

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
  // ─── Cuentas del turno ───
  const { openingCash, shift } = posDemoData
  const cut = shiftCut(recorded, movements, t.baseMovements, t.you)
  const { totals, methods, cashIn, cashOut, netTotal, expected, averageTicket, perGuest } = cut
  const countedValue = counted.trim() === '' ? null : Number(counted)
  const difference = countedValue === null || Number.isNaN(countedValue) ? null : countedValue - expected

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
          <PosMovements movements={cut.movements} closed={closed} onAdd={onAddMovement} />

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
              <PosShiftMessage cut={cut} counted={countedValue ?? 0} difference={differenceText(difference ?? 0)} />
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
