import { ArrowLeft, ArrowRight, MousePointerClick, Sparkles } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { demoOrder } from '../../content/index.ts'
import type { DemoId, DemoView } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { showDemoView, switchDemo, useDemoView } from '../../lib/demo-route.ts'
import { buttonClasses } from '../ui/button-styles.ts'
import { DemoFeatures } from './DemoFeatures.tsx'
import { DemoFrame } from './DemoFrame.tsx'
import { demoScreens, frameFor } from './demo-screens.ts'

const views: readonly DemoView[] = ['demo', 'features']
const viewIcons = { demo: MousePointerClick, features: Sparkles } as const

/**
 * Recorrido de una demo, en dos pestañas: la app simulada y sus características explicadas.
 * La demo sigue montada (oculta) mientras ves las características, así no pierdes lo que hiciste.
 */
export default function DemoTour({ app }: { app: DemoId }) {
  const t = useContent().demos
  const view = useDemoView()
  const { steps, windowTitle } = t.apps[app]
  const [step, setStep] = useState(0)
  const current = steps[step] ?? steps[0]
  const Screen = demoScreens[app]
  const isLast = step === steps.length - 1
  const nextApp = demoOrder[(demoOrder.indexOf(app) + 1) % demoOrder.length] ?? app

  // ─── Pestañas y foco con teclado ───
  const baseId = useId()
  const tabId = (item: DemoView) => `${baseId}-pestana-${item}`
  const panelId = (item: DemoView) => `${baseId}-panel-${item}`
  const tablistRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Partial<Record<DemoView, HTMLButtonElement | null>>>({})
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([])
  // Paso que recibe el foco cuando "Probarlo en la demo" regresa a la pestaña de la demo.
  const pendingFocus = useRef<number | null>(null)

  useEffect(() => {
    if (view !== 'demo' || pendingFocus.current === null) return
    stepRefs.current[pendingFocus.current]?.focus({ preventScroll: true })
    pendingFocus.current = null
  }, [view])

  /** Desde las características: abre la demo en ese paso, con las pestañas a la vista. */

  // ─── Acciones ───
  const openStep = (index: number) => {
    setStep(index)
    pendingFocus.current = index
    tablistRef.current?.scrollIntoView({ block: 'nearest' })
    showDemoView('demo')
  }

  // Flechas, Inicio y Fin mueven entre pestañas, como en cualquier lista de pestañas.
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = views.indexOf(view)
    let target: number
    switch (event.key) {
      case 'ArrowRight':
        target = index + 1
        break
      case 'ArrowLeft':
        target = index - 1
        break
      case 'Home':
        target = 0
        break
      case 'End':
        target = views.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    const next = views[(target + views.length) % views.length] ?? 'demo'
    showDemoView(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <>
      {/* ─── Pestañas Demo y Características ─── */}
      <div
        ref={tablistRef}
        role="tablist"
        aria-label={t.viewsLabel}
        className="mt-6 flex scroll-mt-24 gap-6 border-b border-line"
      >
        {views.map((item) => {
          const Icon = viewIcons[item]
          const selected = item === view
          return (
            <button
              key={item}
              ref={(node) => {
                tabRefs.current[item] = node
              }}
              type="button"
              role="tab"
              id={tabId(item)}
              aria-selected={selected}
              aria-controls={panelId(item)}
              tabIndex={selected ? 0 : -1}
              onClick={() => showDemoView(item)}
              onKeyDown={onTabKeyDown}
              className={cn(
                '-mb-px inline-flex h-11 items-center gap-2 border-b-2 px-1 text-sm font-semibold transition',
                selected
                  ? 'border-accent text-ink'
                  : 'border-transparent text-muted hover:border-line-strong hover:text-ink',
              )}
            >
              <Icon aria-hidden="true" className={cn('size-4', selected && 'text-accent')} />
              {t.views[item]}
            </button>
          )
        })}
      </div>

      {/* ─── Pestaña Demo: los pasos a un lado y la app al otro ─── */}
      <div role="tabpanel" id={panelId('demo')} aria-labelledby={tabId('demo')} hidden={view !== 'demo'}>
        {/* grid-cols-1 = minmax(0, 1fr): en celular la columna no crece con los pasos, que se desplazan de lado. */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
          <div className="min-w-0">
            <ol
              aria-label={t.stepsLabel}
              className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {steps.map((item, index) => {
                const active = index === step
                return (
                  <li key={item.title} className="shrink-0 lg:shrink">
                    <button
                      ref={(node) => {
                        stepRefs.current[index] = node
                      }}
                      type="button"
                      aria-current={active ? 'step' : undefined}
                      onClick={() => setStep(index)}
                      className={cn(
                        'flex w-full items-start gap-3 rounded-2xl border px-3 py-2.5 text-left transition lg:px-4 lg:py-3.5',
                        active
                          ? 'border-accent/40 bg-accent-soft'
                          : 'border-line bg-surface hover:border-line-strong',
                      )}
                    >
                      <span
                        className={cn(
                          'grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold',
                          active ? 'bg-brand text-white' : 'bg-surface-muted text-muted',
                        )}
                      >
                        {index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold whitespace-nowrap text-ink lg:whitespace-normal">
                          {item.title}
                        </span>
                        <span className="mt-1 hidden text-sm leading-relaxed text-muted lg:block">
                          {item.description}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
            <p className="mt-3 text-sm leading-relaxed text-muted lg:hidden">{current.description}</p>
          </div>

          <div className="min-w-0">
            <DemoFrame variant={frameFor(app, step)} title={windowTitle}>
              <Screen step={step} goTo={setStep} />
            </DemoFrame>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                <MousePointerClick aria-hidden="true" className="size-4 shrink-0 text-accent" />
                {current.hint}
              </p>
              {/* En celular los botones se reparten el ancho; si el de la siguiente app no cabe, baja de línea. */}
              <div className="flex flex-wrap gap-2 max-sm:w-full">
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  disabled={step === 0}
                  className={buttonClasses(
                    'secondary',
                    'md',
                    'max-sm:grow disabled:pointer-events-none disabled:opacity-40',
                  )}
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  {t.prev}
                </button>
                <button
                  type="button"
                  onClick={() => (isLast ? switchDemo(nextApp) : setStep(step + 1))}
                  className={buttonClasses('primary', 'md', 'max-sm:grow')}
                >
                  {isLast ? t.nextApp(t.apps[nextApp].tab) : t.next}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Las miniaturas se dibujan solo al abrir esta pestaña: la demo carga igual de rápido. */}
      <div role="tabpanel" id={panelId('features')} aria-labelledby={tabId('features')} hidden={view !== 'features'}>
        {view === 'features' && <DemoFeatures app={app} onOpenStep={openStep} />}
      </div>
    </>
  )
}
