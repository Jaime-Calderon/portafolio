import { lazy, Suspense, useState } from 'react'
import { PageView } from '../../components/layout/PageView.tsx'
import { pageTitleIds } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { useQuoteRoute } from '../../lib/quote-route.ts'

// Se descarga solo al abrir la página, igual que las demos.
const QuoteForm = lazy(() => import('./QuoteForm.tsx'))

/**
 * Página "Cotizar". Se abre con #cotizar. Una vez abierta sigue montada
 * aunque se cierre: si alguien sale a ver una demo y regresa, su lista sigue ahí.
 */
export function QuotePage() {
  const isOpen = useQuoteRoute()
  const t = useContent().quote
  const [wasOpened, setWasOpened] = useState(isOpen)
  if (isOpen && !wasOpened) setWasOpened(true)
  /** Ya se envió: el título sobra, porque la pantalla de gracias trae el suyo. */
  const [isFinished, setIsFinished] = useState(false)

  return (
    // El espacio de arriba y abajo evita que lo que tiene el foco quede pegado al menú o bajo la barra del rango.
    <PageView isOpen={isOpen} titleId={pageTitleIds.quote} className="scroll-pt-6 scroll-pb-52">
      {wasOpened && (
        <>
          <div className={cn('mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8', isFinished && 'sr-only')}>
            <h2
              id={pageTitleIds.quote}
              tabIndex={-1}
              className="text-3xl font-bold tracking-tight text-ink outline-none sm:text-4xl"
            >
              {t.title}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{t.description}</p>
          </div>
          <Suspense fallback={<p className="mx-auto w-full max-w-6xl px-4 pt-10 text-muted sm:px-6 lg:px-8">{t.loading}</p>}>
            <QuoteForm onFinish={setIsFinished} />
          </Suspense>
        </>
      )}
    </PageView>
  )
}
