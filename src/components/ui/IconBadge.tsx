import type { LucideIcon } from 'lucide-react'

/** Ícono blanco sobre el morado de la marca, para encabezar una tarjeta. */
export function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="inline-flex size-12 shrink-0 items-center justify-center self-start rounded-xl bg-brand text-white shadow-lg shadow-violet-600/30">
      <Icon aria-hidden="true" className="size-6" />
    </span>
  )
}
