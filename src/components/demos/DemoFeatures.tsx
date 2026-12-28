import { ArrowRight, Check, Eye, Play, Sparkles, TrendingUp } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { sectionIds } from '../../content/index.ts'
import type { DemoId } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { DemoFrame } from './DemoFrame.tsx'
import { demoButton } from './demo-shared.ts'
import { demoScreens, frameFor } from './demo-screens.ts'

interface DemoFeaturesProps {
  app: DemoId
  /** Regresa a la pestaña de la demo, en ese paso. */
  onOpenStep: (step: number) => void
}

const labelClass = 'flex items-center gap-1.5 text-xs font-bold tracking-wide text-muted uppercase'

/** Pestaña "Características": qué pasa en cada pantalla, por qué está bueno y qué gana un negocio. */
export function DemoFeatures({ app, onOpenStep }: DemoFeaturesProps) {
  const t = useContent().demos
  const { features, steps } = t.apps[app]

  return (
    <div className="mt-8 lg:mt-10">
      {/* ─── Para quién es y qué resuelve ─── */}
      <header>
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-accent">{features.audience}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-balance text-ink sm:text-3xl">
            {features.headline}
          </h3>
          <p className="mt-3 leading-relaxed text-pretty text-muted">{features.summary}</p>
        </div>
        {/* Fuera del ancho del texto: en escritorio las etiquetas caben en una sola línea. */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {features.highlights.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink-soft"
            >
              <Check aria-hidden="true" className="size-4 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </header>

      {/* ─── Una tarjeta por pantalla, con su miniatura ─── */}
      {/* Con un número impar de pantallas, la última ocupa todo el ancho y se acomoda en dos columnas. */}
      <ol className="mt-8 grid gap-5 md:grid-cols-2 md:[&>li:last-child:nth-child(odd)]:col-span-2">
        {steps.map((step, index) => (
          <li key={step.title} className="@container">
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface @2xl:grid @2xl:grid-cols-2">
              <StepPreview app={app} step={index} label={t.tryStep} onOpen={() => onOpenStep(index)} />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h4 className="flex items-center gap-3 text-lg font-bold text-ink">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  {step.title}
                </h4>
                <dl className="mt-4 space-y-4 text-sm leading-relaxed">
                  <div>
                    <dt className={labelClass}>
                      <Eye aria-hidden="true" className="size-3.5" />
                      {t.whatLabel}
                    </dt>
                    <dd className="mt-1 text-pretty text-ink-soft">{step.what}</dd>
                  </div>
                  <div>
                    <dt className={labelClass}>
                      <Sparkles aria-hidden="true" className="size-3.5" />
                      {t.whyLabel}
                    </dt>
                    <dd className="mt-1 text-pretty text-ink-soft">{step.why}</dd>
                  </div>
                  <div className="rounded-2xl bg-accent-soft p-4">
                    <dt className={`${labelClass} text-accent-soft-ink`}>
                      <TrendingUp aria-hidden="true" className="size-3.5" />
                      {t.gainLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-pretty text-ink">{step.gain}</dd>
                  </div>
                </dl>
                <div className="mt-auto pt-5">
                  {/* El nombre accesible dice a qué pantalla lleva (empieza con el texto visible). */}
                  <button
                    type="button"
                    aria-label={`${t.tryStep}: ${step.title}`}
                    onClick={() => onOpenStep(index)}
                    className={demoButton.secondary}
                  >
                    {t.tryStep}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>

      {/* ─── Invitación final ─── */}
      <section className="relative mt-10 overflow-hidden rounded-3xl bg-brand p-6 text-white shadow-xl shadow-violet-600/20 sm:p-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-grid-white [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />
        <div className="relative">
          <h3 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{t.cta.title}</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-pretty text-white/90">{t.cta.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`#${sectionIds.contact}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-violet-800 shadow-lg shadow-indigo-950/20 transition hover:bg-violet-50 focus-visible:outline-white max-sm:grow"
            >
              {t.cta.contact}
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => onOpenStep(0)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/50 px-5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-white max-sm:grow"
            >
              <Play aria-hidden="true" className="size-4" />
              {t.cta.tryDemo}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

// ─── Miniatura en vivo de una pantalla ───
/** Ancho al que se dibuja la ventana antes de reducirla: el de la demo en una laptop. */
const WINDOW_WIDTH = 760
/** El marco de celular de DemoFrame: 22rem de ancho y 38rem de pantalla más su borde. */
const PHONE_WIDTH = 352
const PHONE_HEIGHT = 632
/** Aire alrededor de la miniatura (igual que top-4). */
const PADDING = 16

const noop = () => {}

function useElementSize(ref: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 })
  // Antes de pintar: la miniatura aparece ya con su tamaño, sin brincar.
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const update = () => setSize({ width: element.clientWidth, height: element.clientHeight })
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
  return size
}

interface StepPreviewProps {
  app: DemoId
  step: number
  label: string
  onOpen: () => void
}

/**
 * Miniatura en vivo de una pantalla: la misma demo, reducida y sin interacción (inert).
 * Así siempre coincide con la demo real, con el idioma y con el tema.
 */
function StepPreview({ app, step, label, onOpen }: StepPreviewProps) {
  const t = useContent().demos
  const Screen = demoScreens[app]
  const variant = frameFor(app, step)
  const boxRef = useRef<HTMLDivElement>(null)
  const { width, height } = useElementSize(boxRef)

  const isPhone = variant === 'phone'
  const scale = isPhone
    ? Math.min((height - 2 * PADDING) / PHONE_HEIGHT, (width - 2 * PADDING) / PHONE_WIDTH)
    : (width - 2 * PADDING) / WINDOW_WIDTH
  const left = isPhone ? (width - PHONE_WIDTH * scale) / 2 : PADDING

  return (
    <div
      ref={boxRef}
      className="relative aspect-[16/10] overflow-hidden border-b border-line bg-canvas-alt @2xl:aspect-auto @2xl:min-h-80 @2xl:border-r @2xl:border-b-0"
    >
      {scale > 0 && (
        <div
          inert
          className="pointer-events-none absolute top-4 origin-top-left select-none"
          style={{ left, width: isPhone ? PHONE_WIDTH : WINDOW_WIDTH, transform: `scale(${scale})` }}
        >
          <DemoFrame variant={variant} title={t.apps[app].windowTitle}>
            <Screen step={step} goTo={noop} />
          </DemoFrame>
        </div>
      )}
      {!isPhone && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-canvas-alt"
        />
      )}
      {/* Atajo para el mouse o el dedo; con teclado se usa el botón de la tarjeta. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onOpen}
        className="group absolute inset-0 grid cursor-pointer place-items-center transition hover:bg-ink/5"
      >
        <span className="inline-flex translate-y-1 items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink opacity-0 shadow-lg ring-1 ring-line transition group-hover:translate-y-0 group-hover:opacity-100">
          <Play aria-hidden="true" className="size-4 text-accent" />
          {label}
        </span>
      </button>
    </div>
  )
}
