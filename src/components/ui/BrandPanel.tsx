import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

/** Recuadro morado con cuadrícula para las invitaciones a cotizar. Sus botones van con la variante `light`. */
export function BrandPanel({
  title,
  description,
  className,
  children,
}: {
  title: string
  description: string
  className?: string
  children: ReactNode
}) {
  return (
    <section
      className={cn(
        'relative flex flex-col justify-center overflow-hidden rounded-3xl bg-brand p-6 text-white shadow-xl shadow-violet-600/20 sm:p-10',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-white [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <h3 className="relative text-2xl font-bold tracking-tight text-balance sm:text-3xl">{title}</h3>
      <p className="relative mt-3 max-w-2xl leading-relaxed text-pretty text-white/90">{description}</p>
      <div className="relative mt-6 flex flex-wrap gap-3">{children}</div>
    </section>
  )
}
