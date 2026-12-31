import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'
import { hasReturned } from '../../lib/hash.ts'

interface PageViewProps {
  isOpen: boolean
  /** Id del título: nombra la página y recibe el foco al abrirla (necesita tabIndex={-1}). */
  titleId: string
  /** Id de otro título, si el enlace lleva a esa parte de la página y no al principio. */
  startId?: string
  className?: string
  children: ReactNode
}

/**
 * Página que va debajo del menú y encima de la principal, que así conserva su posición. La usan todas
 * las demás. Se cambia de página con el menú o con el botón "atrás" del navegador.
 */
export function PageView({ isOpen, titleId, startId, className, children }: PageViewProps) {
  const pageRef = useRef<HTMLElement>(null)
  const openerRef = useRef<Element | null>(null)

  // useLayoutEffect: todavía se sabe qué enlace tenía el foco antes de que la página de atrás lo pierda.
  useLayoutEffect(() => {
    const page = pageRef.current
    const active = document.activeElement
    if (isOpen) {
      const start = startId ? document.getElementById(startId) : null
      const cameBack = hasReturned()
      if (!cameBack) openerRef.current = active
      // Con un enlace se empieza arriba, o en la parte que pide; con "atrás" se queda donde estaba.
      if (page && (!cameBack || (start && page.scrollTop === 0))) {
        const distance = start ? start.getBoundingClientRect().top - page.getBoundingClientRect().top : 0
        page.scrollTo({ top: start ? page.scrollTop + distance - 32 : 0 })
      } else if (page?.contains(active)) return
      // El foco va al título, para que el lector de pantalla anuncie la página nueva.
      ;(start ?? document.getElementById(titleId))?.focus({ preventScroll: true })
      return
    }
    // Al regresar con "atrás", el foco vuelve al enlace que la abrió, salvo que esté en el menú.
    const isInMenu = active !== document.body && !active?.closest('main')
    if (hasReturned() && !isInMenu && openerRef.current instanceof HTMLElement) {
      openerRef.current.focus({ preventScroll: true })
    }
  }, [isOpen, titleId, startId])

  return (
    <main
      ref={pageRef}
      hidden={!isOpen}
      data-page=""
      aria-labelledby={titleId}
      className={cn(
        'fixed inset-x-0 top-16 bottom-0 z-30 overflow-y-auto overscroll-contain bg-canvas text-ink [scrollbar-gutter:stable]',
        className,
      )}
    >
      <div className="flex min-h-full flex-col">{children}</div>
    </main>
  )
}
