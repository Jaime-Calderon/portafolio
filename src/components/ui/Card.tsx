import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

interface CardProps {
  icon: LucideIcon
  title: string
  children: ReactNode
  className?: string
}

/** Tarjeta con ícono y título, usada en "Sobre mí" y "Perfil". */
export function Card({ icon: Icon, title, children, className }: CardProps) {
  return (
    <div className={cn('rounded-2xl border border-line bg-surface p-6 sm:p-7', className)}>
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-soft-ink">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <h3 className="text-lg font-bold text-ink">{title}</h3>
      </div>
      <div className="mt-5">{children}</div>
    </div>
  )
}
