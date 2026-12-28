import { BadgeCheck, CircleCheck, Clock, Flower2, Ticket, UserX, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { BookingPaymentState } from '../../../content/index.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { clients, firstName } from './booking-model.ts'

/** Cada estado lleva color, ícono y texto: nunca solo el color. */
const stateStyles: Record<BookingPaymentState, { badge: string; icon: LucideIcon }> = {
  done: { badge: 'border border-line-strong bg-surface-muted text-ink-soft', icon: CircleCheck },
  noShow: { badge: 'bg-rose-500/15 text-rose-800 dark:text-rose-200', icon: UserX },
  package: { badge: 'bg-accent-soft text-accent-soft-ink', icon: Ticket },
  paid: { badge: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200', icon: BadgeCheck },
  deposit: { badge: 'bg-sky-500/15 text-sky-800 dark:text-sky-200', icon: Wallet },
  unpaid: { badge: 'bg-amber-500/15 text-amber-800 dark:text-amber-200', icon: Clock },
}

export function PaymentBadge({ state }: { state: BookingPaymentState }) {
  const t = useContent().demos.apps.booking
  const { badge, icon: Icon } = stateStyles[state]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] font-semibold whitespace-nowrap',
        badge,
      )}
    >
      <Icon aria-hidden="true" className="size-3" />
      {t.states[state]}
    </span>
  )
}

export function NewBadge() {
  const t = useContent().demos.apps.booking
  return (
    <span className="rounded-full bg-brand px-2 py-0.5 text-[0.65rem] font-bold tracking-wide text-white uppercase">
      {t.newBadge}
    </span>
  )
}

/** Inicial de un cliente en un círculo (decorativa: el nombre siempre va al lado). */
export function Avatar({ client, className }: { client: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft text-xs font-bold text-accent-soft-ink',
        className,
      )}
    >
      {clients[client]?.name.charAt(0)}
    </span>
  )
}

/** Barra de arriba del celular: el negocio y la cuenta con la que se reserva. */
export function PhoneHeader({ account }: { account: number }) {
  const t = useContent().demos.apps.booking
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="flex items-center gap-2 font-bold text-ink">
        <Flower2 aria-hidden="true" className="size-5 text-accent" />
        {t.business}
      </p>
      <span className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
        {firstName(account)}
        <Avatar client={account} />
      </span>
    </div>
  )
}

/** Mensaje breve tras una acción; se anuncia a lectores de pantalla. */
export function Notice({ children }: { children: string }) {
  return <output className="block min-h-5 text-sm font-medium text-accent">{children}</output>
}

/** Etiqueta pequeña sobre cada grupo de opciones. */
export const groupLabel = 'text-xs font-bold tracking-wide text-muted uppercase'
