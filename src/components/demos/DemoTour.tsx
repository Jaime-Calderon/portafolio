import { ArrowLeft, ArrowRight, MousePointerClick } from 'lucide-react'
import { useState } from 'react'
import type { ComponentType } from 'react'
import { demoOrder } from '../../content/index.ts'
import type { DemoId } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { switchDemo } from '../../lib/demo-route.ts'
import { buttonClasses } from '../ui/button-styles.ts'
import { DemoFrame } from './DemoFrame.tsx'
import type { DemoScreenProps } from './demo-shared.ts'
import { PosDemo } from './PosDemo.tsx'
import { ProductionDemo } from './ProductionDemo.tsx'
import { RewardsDemo } from './RewardsDemo.tsx'

const screens: Record<DemoId, ComponentType<DemoScreenProps>> = {
  pos: PosDemo,
  production: ProductionDemo,
  rewards: RewardsDemo,
}

/** Recorrido de una demo: la lista de funciones y la app simulada. */
export default function DemoTour({ app }: { app: DemoId }) {
  const t = useContent().demos
  const { steps, windowTitle } = t.apps[app]
  const [step, setStep] = useState(0)
  const current = steps[step] ?? steps[0]
  const Screen = screens[app]
  const isLast = step === steps.length - 1
  const nextApp = demoOrder[(demoOrder.indexOf(app) + 1) % demoOrder.length] ?? app

  // grid-cols-1 = minmax(0, 1fr): en celular la columna no crece con los pasos, que se desplazan de lado.
  return (
    <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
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
        <DemoFrame variant={app === 'rewards' ? 'phone' : 'window'} title={windowTitle}>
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
  )
}
