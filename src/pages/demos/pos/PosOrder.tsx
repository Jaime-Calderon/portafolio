import { ArrowRight, Check, Minus, Plus, Send } from 'lucide-react'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import { MAX_GUESTS, TABLES, type OrderLine } from './pos-model.ts'

interface PosOrderProps {
  table: number
  busyTables: readonly number[]
  category: number
  lines: readonly OrderLine[]
  subtotal: number
  guests: number
  sent: boolean
  paid: boolean
  onTable: (table: number) => void
  onCategory: (index: number) => void
  /** Suma o quita piezas de un platillo. */
  onChange: (id: string, delta: number) => void
  onGuests: (guests: number) => void
  onSend: () => void
  onNewCheck: () => void
  goTo: (step: number) => void
}

/** Paso 1 del punto de venta: el mesero elige la mesa, arma la cuenta y la manda a cocina. */
export function PosOrder({
  table,
  busyTables,
  category,
  lines,
  subtotal,
  guests,
  sent,
  paid,
  onTable,
  onCategory,
  onChange,
  onGuests,
  onSend,
  onNewCheck,
  goTo,
}: PosOrderProps) {
  const t = useContent().demos.apps.pos
  const { money } = useFormatters()

  return (
    <div className="space-y-5">
      {/* ─── Mesas: las ocupadas no se pueden elegir ─── */}
      <fieldset>
        <legend className="text-xs font-bold tracking-wide text-muted uppercase">{t.tablesLabel}</legend>
        <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {TABLES.map((tableNumber) => {
            const busy = busyTables.includes(tableNumber)
            const active = tableNumber === table
            return (
              <button
                key={tableNumber}
                type="button"
                disabled={busy || paid || sent}
                aria-pressed={active}
                onClick={() => onTable(tableNumber)}
                className={cn(
                  'rounded-xl border px-2.5 py-2 text-left transition disabled:cursor-not-allowed',
                  active ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:border-accent/50',
                  busy && 'opacity-60',
                )}
              >
                <span className="block text-sm font-semibold text-ink">{t.tableName(tableNumber)}</span>
                <span
                  className={cn(
                    'flex items-center gap-1.5 text-xs font-medium',
                    busy ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-700 dark:text-emerald-300',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn('size-1.5 rounded-full', busy ? 'bg-amber-500' : 'bg-emerald-500')}
                  />
                  {busy ? t.busy : t.free}
                </span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_16rem]">
        {/* ─── Menú por categorías: cada toque suma una pieza ─── */}
        <div>
          <fieldset>
            <legend className="sr-only">{t.categoriesLabel}</legend>
            <div className="flex flex-wrap gap-2">
              {t.categories.map((group, index) => (
                <button
                  key={group.name}
                  type="button"
                  aria-pressed={index === category}
                  onClick={() => onCategory(index)}
                  className={cn(demoButton.chip, index === category ? demoButton.chipOn : demoButton.chipOff)}
                >
                  {group.name}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-3">
            {(t.categories[category]?.items ?? []).map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={paid}
                onClick={() => onChange(item.id, 1)}
                className="group rounded-xl border border-line bg-surface p-3 text-left transition hover:border-accent/50 active:scale-[0.98] disabled:opacity-50"
              >
                <span className="block text-sm font-semibold text-ink">{item.name}</span>
                <span className="mt-1 flex items-center justify-between text-sm text-muted">
                  {money(item.price)}
                  <Plus aria-hidden="true" className="size-4 text-accent opacity-60 transition group-hover:opacity-100" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ─── Cuenta de la mesa: comensales, renglones y envío a cocina ─── */}
        <div className="flex flex-col rounded-xl border border-line bg-surface-muted p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-ink">
              {t.checkTitle} · {t.tableName(table)}
            </h3>
            {(paid || sent) && (
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-xs font-semibold',
                  paid
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-accent-soft text-accent-soft-ink',
                )}
              >
                {paid ? t.paidBadge : t.inKitchen}
              </span>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 text-sm">
            <span className="text-muted">{t.guestsLabel}</span>
            <span className="flex items-center gap-1">
              <button
                type="button"
                aria-label={t.removeGuest}
                disabled={paid || guests <= 1}
                onClick={() => onGuests(Math.max(1, guests - 1))}
                className="grid size-7 place-items-center rounded-lg border border-line bg-surface text-ink-soft transition hover:border-accent/50 disabled:opacity-40"
              >
                <Minus aria-hidden="true" className="size-3.5" />
              </button>
              <span className="w-7 text-center font-semibold text-ink tabular-nums" aria-live="polite">
                {guests}
              </span>
              <button
                type="button"
                aria-label={t.addGuest}
                disabled={paid || guests >= MAX_GUESTS}
                onClick={() => onGuests(Math.min(MAX_GUESTS, guests + 1))}
                className="grid size-7 place-items-center rounded-lg border border-line bg-surface text-ink-soft transition hover:border-accent/50 disabled:opacity-40"
              >
                <Plus aria-hidden="true" className="size-3.5" />
              </button>
            </span>
          </div>
          {lines.length === 0 ? (
            <p className="mt-3 flex-1 text-sm text-muted">{t.emptyCheck}</p>
          ) : (
            <ul className="mt-3 flex-1 space-y-1.5 border-t border-line pt-3">
              {lines.map((line) => (
                <li key={line.id} className="flex items-center gap-2 text-sm">
                  <span className="min-w-0 flex-1 text-ink">{t.lineItem(line.quantity, line.name)}</span>
                  <span className="text-ink-soft tabular-nums">{money(line.price * line.quantity)}</span>
                  {!paid && (
                    <button
                      type="button"
                      aria-label={t.removeOne(line.name)}
                      onClick={() => onChange(line.id, -1)}
                      className="grid size-6 place-items-center rounded-md text-muted transition hover:bg-surface hover:text-ink"
                    >
                      <Minus aria-hidden="true" className="size-3.5" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
            <span className="text-sm text-muted">{t.subtotal}</span>
            <span className="text-lg font-bold text-ink tabular-nums">{money(subtotal)}</span>
          </div>
          {paid ? (
            <button type="button" onClick={onNewCheck} className={cn(demoButton.secondary, 'mt-3 w-full')}>
              {t.newCheck}
            </button>
          ) : (
            <>
              <button
                type="button"
                disabled={lines.length === 0 || sent}
                onClick={onSend}
                className={cn(demoButton.primary, 'mt-3 w-full')}
              >
                {sent ? (
                  <Check aria-hidden="true" className="size-4" />
                ) : (
                  <Send aria-hidden="true" className="size-4" />
                )}
                {sent ? t.inKitchen : t.sendToKitchen}
              </button>
              {sent && (
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  className="mt-2 inline-flex items-center justify-center gap-1 text-sm font-semibold text-accent hover:underline"
                >
                  {t.steps[1]?.title}
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
