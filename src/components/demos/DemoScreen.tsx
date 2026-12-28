import { ArrowLeft } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef } from 'react'
import { demoOrder } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { closeDemo, demoFromHash, switchDemo, useDemoRoute } from '../../lib/demo-route.ts'
import { LanguageToggle } from '../controls/LanguageToggle.tsx'
import { ThemeSelector } from '../controls/ThemeSelector.tsx'
import { buttonClasses } from '../ui/button-styles.ts'

// Las demos se descargan solo cuando alguien abre una: la página principal no carga de más.
const DemoTour = lazy(() => import('./DemoTour.tsx'))

const titleId = 'demos-titulo'
const CURRENT_YEAR = new Date().getFullYear()

/**
 * Pantalla completa con las demos interactivas. Se abre con los enlaces #demo-… de las
 * tarjetas de proyectos y queda encima del sitio, que conserva su posición al volver.
 */
export function DemoScreen() {
  const demo = useDemoRoute()
  const t = useContent().demos
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const isOpen = demo !== null

  // ─── La dirección #demo-… abre y cierra la pantalla ───
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) {
      dialog.showModal()
      // El foco va al título (se anuncia al lector de pantalla) y no al primer botón.
      headingRef.current?.focus({ preventScroll: true })
    }
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  // Mientras la demo está abierta, la página de atrás no se desplaza.
  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = ''
    }
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      // Escape cierra el diálogo; si la URL todavía apunta a la demo, también se regresa.
      onClose={() => {
        if (demoFromHash(window.location.hash)) closeDemo()
      }}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-y-auto overscroll-contain bg-canvas p-0 text-ink"
    >
      {demo && (
        <div className="min-h-full">
          <div className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={closeDemo}
                className={buttonClasses('ghost', 'md', 'px-3 sm:px-4')}
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                {t.back}
              </button>
              <div className="flex items-center gap-2">
                <LanguageToggle />
                <ThemeSelector />
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-12">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                ref={headingRef}
                id={titleId}
                tabIndex={-1}
                className="text-3xl font-bold tracking-tight text-ink outline-none sm:text-4xl"
              >
                {t.title}
              </h2>
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-soft-ink">
                {t.fakeData}
              </span>
            </div>
            <p className="mt-3 max-w-2xl text-muted">{t.description}</p>

            {/* min-w-0: un fieldset no se encoge más que su contenido, y en celular la fila se desliza de lado. */}
            <fieldset className="mt-8 min-w-0">
              <legend className="sr-only">{t.appsLabel}</legend>
              {/* En celular se desliza de lado; py-3/-my-3 deja aire para que no se recorte la sombra. */}
              <div className="-mx-4 -my-3 flex gap-2 overflow-x-auto px-4 py-3 sm:mx-0 sm:my-0 sm:flex-wrap sm:overflow-visible sm:p-0">
                {demoOrder.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={id === demo}
                    onClick={() => switchDemo(id)}
                    className={cn(
                      'h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition',
                      id === demo
                        ? 'bg-brand text-white shadow-lg shadow-violet-600/25'
                        : 'border border-line bg-surface text-ink-soft hover:border-accent/50 hover:text-accent',
                    )}
                  >
                    {t.apps[id].tab}
                  </button>
                ))}
              </div>
            </fieldset>

            <Suspense fallback={<p className="mt-10 text-muted">{t.loading}</p>}>
              {/* La key reinicia la demo al cambiar de app (cambiar de pestaña no la reinicia). */}
              <DemoTour key={demo} app={demo} />
            </Suspense>

            <p className="mt-14 border-t border-line pt-6 text-xs leading-relaxed text-muted">
              {t.legal(CURRENT_YEAR)}
            </p>
          </div>
        </div>
      )}
    </dialog>
  )
}
