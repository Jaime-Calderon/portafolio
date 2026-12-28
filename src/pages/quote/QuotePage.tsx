import { lazy, Suspense, useState } from 'react'
import { pageContainer } from '../../components/layout/page-styles.ts'
import { PageHeader } from '../../components/layout/PageHeader.tsx'
import { PageView } from '../../components/layout/PageView.tsx'
import { pageTitleIds } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { usePage } from '../../lib/page-route.ts'

// Se descarga solo al abrir la página, igual que las demos.
const QuoteForm = lazy(() => import('./QuoteForm.tsx'))

/**
 * Página "Cotizar". Se abre con #cotizar. Una vez abierta sigue montada
 * aunque se cierre: si alguien sale a ver una demo y regresa, su lista sigue ahí.
 */
export function QuotePage() {
  const isOpen = usePage() === 'quote'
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
          <div className={cn(pageContainer, 'pt-6 sm:pt-8', isFinished && 'sr-only')}>
            <PageHeader id={pageTitleIds.quote} title={t.title} description={t.description} />
          </div>
          <Suspense fallback={<p className={cn(pageContainer, 'pt-10 text-muted')}>{t.loading}</p>}>
            <QuoteForm onFinish={setIsFinished} />
          </Suspense>
        </>
      )}
    </PageView>
  )
}
