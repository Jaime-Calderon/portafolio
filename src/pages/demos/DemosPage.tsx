import { ArrowRight, Lightbulb } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { pageContainer } from '../../components/layout/page-styles.ts'
import { PageHeader } from '../../components/layout/PageHeader.tsx'
import { PageView } from '../../components/layout/PageView.tsx'
import { textLink } from '../../components/ui/button-styles.ts'
import { demoOrder, pageTitleIds } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { switchDemo, useDemoRoute } from '../../lib/demo-route.ts'
import { pageHref } from '../../lib/page-route.ts'

// Las demos se descargan solo cuando alguien abre una: la página principal no carga de más.
const DemoTour = lazy(() => import('./DemoTour.tsx'))

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Página "Demos", con las demos interactivas. Se abre desde el menú o con los enlaces #demo-… de las
 * tarjetas de proyectos.
 */
export function DemosPage() {
  const demo = useDemoRoute()
  const t = useContent().demos

  return (
    <PageView isOpen={demo !== null} titleId={pageTitleIds.demos}>
      {demo && (
        <div className={cn(pageContainer, 'pt-8 pb-16 lg:pt-12')}>
          <PageHeader
            id={pageTitleIds.demos}
            title={t.title}
            description={t.description}
            badge={
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-soft-ink">
                {t.fakeData}
              </span>
            }
          />

          <aside className="mt-8 flex max-w-3xl gap-4 rounded-2xl border border-accent/30 bg-accent-soft/40 p-5 sm:p-6">
            <Lightbulb aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
            <div>
              <h3 className="font-bold text-ink">{t.intro.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-ink-soft">{t.intro.description}</p>
              <a href={pageHref.quote} className={cn(textLink, 'mt-3')}>
                {t.intro.cta}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </aside>

          <p className="mt-10 font-semibold text-ink">{t.pickTitle}</p>
          {/* min-w-0: un fieldset no se encoge más que su contenido, y en celular la fila se desliza de lado. */}
          <fieldset className="mt-3 min-w-0">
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
      )}
    </PageView>
  )
}
