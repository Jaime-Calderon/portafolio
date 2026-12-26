import { FileText, Hammer, Rocket, Video, type LucideIcon } from 'lucide-react'
import { sectionIds, type ProcessIcon } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { Section } from '../layout/Section.tsx'

const icons: Record<ProcessIcon, LucideIcon> = {
  call: Video,
  proposal: FileText,
  build: Hammer,
  delivery: Rocket,
}

/** Línea de tiempo: vertical en móvil, horizontal en escritorio. */
export function Process() {
  const t = useContent()
  const { steps } = t.process

  return (
    <Section id={sectionIds.process} heading={t.process}>
      <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
        {steps.map((step, index) => {
          const Icon = icons[step.icon]
          const isLast = index === steps.length - 1
          return (
            <li key={step.title} className="relative flex gap-5 lg:flex-col">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-14 -bottom-8 left-6 w-px -translate-x-1/2 bg-linear-to-b from-violet-500/80 to-blue-500/50 lg:top-6 lg:-right-6 lg:bottom-auto lg:left-14 lg:h-px lg:w-auto lg:translate-x-0 lg:bg-linear-to-r"
                />
              )}
              <span className="relative inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-violet-600/30">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">
                  {t.process.stepLabel} {index + 1}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
