import { Check, ChefHat, Send } from 'lucide-react'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import { MY_TICKET } from './pos-model.ts'
import type { OrderLine } from './pos-model.ts'

interface PosKitchenProps {
  table: number
  lines: readonly OrderLine[]
  sent: boolean
  /** Comandas ya listas, por su clave. */
  ready: readonly string[]
  onSend: () => void
  onReady: (key: string) => void
}

/** Paso 2 del punto de venta: la cocina ve la comanda de la demo junto a las de otras mesas. */
export function PosKitchen({ table, lines, sent, ready, onSend, onReady }: PosKitchenProps) {
  const t = useContent().demos.apps.pos
  const menu = t.categories.flatMap((group) => group.items)
  const nameOf = (id: string) => menu.find((item) => item.id === id)?.name ?? id

  return (
    <div>
      <h3 className="flex items-center gap-2 font-semibold text-ink">
        <ChefHat aria-hidden="true" className="size-5 text-accent" />
        {t.kitchenTitle}
      </h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {/* La comanda de la demo va primero; si no se ha mandado, un botón para mandarla. */}
        {sent ? (
          <Ticket
            title={t.tableName(table)}
            time={t.justNow}
            lines={lines.map((line) => t.lineItem(line.quantity, line.name))}
            ready={ready.includes(MY_TICKET)}
            highlight
            readyLabel={t.ready}
            markReadyLabel={t.markReady}
            onReady={() => onReady(MY_TICKET)}
          />
        ) : (
          <li className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-line p-4 text-center">
            <p className="text-sm text-muted">{t.notSent}</p>
            <button type="button" disabled={lines.length === 0} onClick={onSend} className={cn(demoButton.primary, 'mt-3')}>
              <Send aria-hidden="true" className="size-4" />
              {t.sendNow}
            </button>
          </li>
        )}
        {t.otherTickets.map((ticket, index) => {
          const key = `ticket-${index}`
          return (
            <Ticket
              key={key}
              title={t.tableName(ticket.table)}
              time={t.minutesAgo(ticket.minutes)}
              lines={ticket.items.map((item) => t.lineItem(item.quantity, nameOf(item.id)))}
              ready={ready.includes(key)}
              readyLabel={t.ready}
              markReadyLabel={t.markReady}
              onReady={() => onReady(key)}
            />
          )
        })}
      </ul>
    </div>
  )
}

interface TicketProps {
  title: string
  time: string
  lines: readonly string[]
  ready: boolean
  highlight?: boolean
  readyLabel: string
  markReadyLabel: string
  onReady: () => void
}

/** Una comanda: mesa, hace cuánto llegó, platillos y el botón "Listo". */
function Ticket({ title, time, lines, ready, highlight, readyLabel, markReadyLabel, onReady }: TicketProps) {
  return (
    <li
      className={cn(
        'flex flex-col rounded-xl border bg-surface p-4 transition',
        ready
          ? 'border-emerald-500/40 opacity-75'
          : highlight
            ? 'border-accent shadow-md shadow-violet-600/10'
            : 'border-line',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-ink">{title}</span>
        <span className="text-xs text-muted">{time}</span>
      </div>
      <ul className="mt-2 flex-1 space-y-1 text-sm text-ink-soft">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {ready ? (
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
          <Check aria-hidden="true" className="size-4" />
          {readyLabel}
        </p>
      ) : (
        <button type="button" onClick={onReady} className={cn(demoButton.secondary, 'mt-3 py-2')}>
          {markReadyLabel}
        </button>
      )}
    </li>
  )
}
