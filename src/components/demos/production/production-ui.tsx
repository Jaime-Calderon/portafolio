import { AlertTriangle, CheckCircle2, CirclePause, Clock, PackageCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../../../lib/cn.ts'
import type { BoardStatus } from './production-model.ts'

/** Cada estado lleva color, ícono y texto: nunca solo el color. */
const statusStyles: Record<BoardStatus, { badge: string; dot: string; icon: LucideIcon }> = {
  onTrack: {
    badge: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200',
    dot: 'bg-emerald-500',
    icon: CheckCircle2,
  },
  atRisk: {
    badge: 'bg-amber-500/15 text-amber-800 dark:text-amber-200',
    dot: 'bg-amber-500',
    icon: AlertTriangle,
  },
  late: {
    badge: 'bg-rose-500/15 text-rose-800 dark:text-rose-200',
    dot: 'bg-rose-500',
    icon: Clock,
  },
  paused: {
    badge: 'border border-line-strong bg-surface-muted text-ink-soft',
    dot: 'bg-slate-400',
    icon: CirclePause,
  },
  delivered: {
    badge: 'bg-accent-soft text-accent-soft-ink',
    dot: 'bg-violet-500',
    icon: PackageCheck,
  },
}

export function StatusBadge({ status, label }: { status: BoardStatus; label: string }) {
  const { badge, icon: Icon } = statusStyles[status]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] font-semibold whitespace-nowrap',
        badge,
      )}
    >
      <Icon aria-hidden="true" className="size-3" />
      {label}
    </span>
  )
}

export function StatusDot({ status }: { status: BoardStatus }) {
  return <span aria-hidden="true" className={cn('size-2 shrink-0 rounded-full', statusStyles[status].dot)} />
}

/** Muestra el texto sin partir códigos como PED-1043 en el guion al saltar de línea. */
export function KeepCodesTogether({ text }: { text: string }) {
  return text.split(/([A-Z]{2,}-\d+)/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={`${part}-${index}`} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

/** Mensaje breve tras una acción; se anuncia a lectores de pantalla. */
export function Notice({ children }: { children: string }) {
  return <output className="block min-h-5 text-sm font-medium text-accent">{children}</output>
}
