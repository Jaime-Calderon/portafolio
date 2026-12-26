import type { ReactNode } from 'react'

/** Etiqueta pequeña para tecnologías y habilidades. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-soft-ink">
      {children}
    </span>
  )
}
