import type { ReactNode } from 'react'

/** Título y descripción de una página. El título recibe el foco al abrirla (ver PageView). */
export function PageHeader({
  id,
  eyebrow,
  title,
  description,
  badge,
}: {
  id: string
  /** Etiqueta pequeña sobre el título. */
  eyebrow?: string
  title: string
  description: string
  /** Aviso junto al título. */
  badge?: ReactNode
}) {
  return (
    <header>
      {eyebrow && <p className="mb-3 text-sm font-bold tracking-[0.2em] text-accent uppercase">{eyebrow}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <h2
          id={id}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight text-balance text-ink outline-none sm:text-4xl"
        >
          {title}
        </h2>
        {badge}
      </div>
      <p className="mt-3 max-w-2xl text-pretty text-muted">{description}</p>
    </header>
  )
}
