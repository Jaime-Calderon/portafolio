import { CalendarDays } from 'lucide-react'
import { useState } from 'react'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import { boardStatuses } from './production-model.ts'
import type { BoardStatus } from './production-model.ts'
import { StatusBadge, StatusDot } from './production-ui.tsx'

interface ProductionBoardProps {
  stages: readonly number[]
  statusOf: (index: number) => BoardStatus
  selected: number
  onOpen: (index: number) => void
}

/** Tablero: cada pedido en la columna de su etapa, con su estado y su fecha de entrega. */
export function ProductionBoard({ stages, statusOf, selected, onOpen }: ProductionBoardProps) {
  const t = useContent().demos.apps.production
  const [filter, setFilter] = useState<BoardStatus | 'all'>('all')

  // ─── Pedidos con su etapa y estado ───
  const orders = t.orders.map((order, index) => ({ order, index, stage: stages[index] ?? 0, status: statusOf(index) }))
  const countOf = (status: BoardStatus) => orders.filter((item) => item.status === status).length
  const visible = orders.filter((item) => filter === 'all' || item.status === filter)
  const lastColumn = t.columns.length - 1

  const chip = (value: BoardStatus | 'all', label: string, count: number) => (
    <button
      key={value}
      type="button"
      aria-pressed={filter === value}
      onClick={() => setFilter(value)}
      className={cn(
        demoButton.chip,
        'inline-flex items-center gap-1.5',
        filter === value ? demoButton.chipOn : demoButton.chipOff,
      )}
    >
      {value !== 'all' && <StatusDot status={value} />}
      {label}
      <span
        className={cn(
          'rounded-full px-1.5 text-xs',
          filter === value ? 'bg-white/20 text-white' : 'bg-surface-muted text-ink-soft',
        )}
      >
        {count}
      </span>
    </button>
  )

  return (
    <div>
      {/* ─── Filtro por estado ─── */}
      <fieldset>
        <legend className="sr-only">{t.statusFilterLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {chip('all', t.allOrders, orders.length)}
          {boardStatuses.map((status) => chip(status, t.statuses[status], countOf(status)))}
        </div>
      </fieldset>

      {/* ─── Columnas del tablero ─── */}
      <div className="-mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
        {t.columns.map((column, columnIndex) => {
          const items = visible.filter(
            ({ stage }) => column.stages.includes(stage) || (columnIndex === lastColumn && stage >= t.stages.length),
          )
          return (
            <div key={column.name} className="w-60 shrink-0 rounded-xl bg-surface-muted p-3 md:w-auto">
              <h3 className="flex items-center justify-between gap-2 text-xs font-bold tracking-wide text-muted uppercase">
                {column.name}
                <span className="rounded-full bg-surface px-2 py-0.5 text-ink">{items.length}</span>
              </h3>
              {items.length === 0 ? (
                <p className="mt-3 rounded-lg border-2 border-dashed border-line p-3 text-center text-xs text-muted">
                  {t.emptyColumn}
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {items.map(({ order, index, stage, status }) => (
                    <li key={order.code}>
                      <button
                        type="button"
                        onClick={() => onOpen(index)}
                        className={cn(
                          'w-full rounded-lg border bg-surface p-3 text-left shadow-sm transition hover:border-accent/50 hover:shadow-md',
                          index === selected ? 'border-accent/60' : 'border-line',
                        )}
                      >
                        <span className="font-mono text-xs font-semibold text-accent">{order.code}</span>
                        <span className="mt-1 block text-sm font-semibold text-ink">{order.product}</span>
                        <span className="block text-xs text-muted">{order.client}</span>
                        <span className="mt-2 flex flex-wrap gap-1.5">
                          {status !== 'delivered' && (
                            <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[0.7rem] font-semibold text-accent-soft-ink">
                              {t.stages[stage]?.name}
                            </span>
                          )}
                          <StatusBadge status={status} label={t.statuses[status]} />
                        </span>
                        <span
                          className={cn(
                            'mt-2 flex items-center gap-1 text-xs',
                            status === 'late' ? 'font-semibold text-rose-700 dark:text-rose-300' : 'text-muted',
                          )}
                        >
                          <CalendarDays aria-hidden="true" className="size-3.5 shrink-0" />
                          {t.dueOn(order.due)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
