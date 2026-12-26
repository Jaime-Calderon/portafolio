import type { ReactNode } from 'react'
import type { SectionHeading } from '../../content/index.ts'
import { cn } from '../../lib/cn.ts'

interface SectionProps {
  id: string
  heading: SectionHeading
  /** 'alt' usa el fondo alterno para dar ritmo entre secciones. */
  tone?: 'default' | 'alt'
  children: ReactNode
}

/** Contenedor común de cada sección: ancla, encabezado y ancho máximo. */
export function Section({ id, heading, tone = 'default', children }: SectionProps) {
  const titleId = `${id}-titulo`

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn('py-20 sm:py-28', tone === 'alt' && 'bg-canvas-alt')}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.2em] text-accent uppercase">
            {heading.eyebrow}
          </p>
          <h2
            id={titleId}
            className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-ink sm:text-4xl"
          >
            {heading.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">
            {heading.description}
          </p>
        </div>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  )
}
