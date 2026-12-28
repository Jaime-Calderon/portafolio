import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

interface PageViewProps {
  isOpen: boolean
  /** Id del título: nombra la página y recibe el foco al abrirla (necesita tabIndex={-1}). */
  titleId: string
  className?: string
  children: ReactNode
}

/**
 * Página que va debajo del menú y encima de la principal, que así conserva su posición. La usan las
 * demos y "Cotizar". Se cambia de página con el menú o con el botón "atrás" del navegador.
 */
export function PageView({ isOpen, titleId, className, children }: PageViewProps) {
  const pageRef = useRef<HTMLElement>(null)
  const openerRef = useRef<Element | null>(null)

  // useLayoutEffect: todavía se sabe qué enlace tenía el foco antes de que la página de atrás lo pierda.
  useLayoutEffect(() => {
    const active = document.activeElement
    if (isOpen) {
      openerRef.current = active
      // El foco va al título, para que el lector de pantalla anuncie la página nueva.
      document.getElementById(titleId)?.focus({ preventScroll: true })
      return
    }
    // Al regresar con "atrás", el foco vuelve al enlace que la abrió.
    const lostFocus = active === document.body || pageRef.current?.contains(active)
    if (lostFocus && openerRef.current instanceof HTMLElement) openerRef.current.focus({ preventScroll: true })
    openerRef.current = null
  }, [isOpen, titleId])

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
