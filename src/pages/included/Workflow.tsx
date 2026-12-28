import { Calculator, FileText, Hammer, Rocket, Video, type LucideIcon } from 'lucide-react'
import { textLink } from '../../components/ui/button-styles.ts'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { site, type WorkStepIcon } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { pageHref } from '../../lib/page-route.ts'

const stepIcons: Record<WorkStepIcon, LucideIcon> = {
  quote: Calculator,
  call: Video,
  proposal: FileText,
  build: Hammer,
  delivery: Rocket,
}

/** Cómo trabajamos, paso a paso: línea de tiempo vertical en celular y horizontal en escritorio. */
export function Workflow() {
  const { included, quote, contact } = useContent()
  const { title, stepLabel, steps } = included.workflow

  return (
    <>
      <h3 className="mt-16 text-2xl font-bold tracking-tight text-ink sm:mt-20">{title}</h3>
      <ol className="mt-8 grid gap-10 lg:grid-cols-5 lg:gap-8">
        {steps.map((step, index) => {
          const Icon = stepIcons[step.icon]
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
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">
                  {stepLabel} {index + 1}
                </p>
                <h4 className="mt-1.5 text-lg font-bold text-ink">{step.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                {step.icon === 'quote' && (
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
                    <ButtonLink href={pageHref.quote}>{quote.open}</ButtonLink>
                    <a href={`mailto:${site.email}`} className={textLink}>
                      {contact.emailCta}
                    </a>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}
