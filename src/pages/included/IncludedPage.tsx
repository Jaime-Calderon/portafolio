import {
  ArrowRight,
  Calculator,
  Eye,
  FileText,
  FolderInput,
  GraduationCap,
  Hammer,
  LifeBuoy,
  Lock,
  Rocket,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { Section } from '../../components/layout/Section.tsx'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { Tag } from '../../components/ui/Tag.tsx'
import { sectionIds, site, type IncludedIcon, type WorkStepIcon } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { quoteHref } from '../../lib/quote-route.ts'

const cardIcons: Record<IncludedIcon, LucideIcon> = {
  transfer: FolderInput,
  preview: Eye,
  training: GraduationCap,
  support: LifeBuoy,
  privacy: Lock,
}

const stepIcons: Record<WorkStepIcon, LucideIcon> = {
  quote: Calculator,
  call: Video,
  proposal: FileText,
  build: Hammer,
  delivery: Rocket,
}

const textLink = 'font-semibold text-accent underline-offset-4 hover:underline'

/** "Qué incluye": lo que recibe el cliente, cómo trabajamos y el enlace a las preguntas frecuentes. */
export function Included() {
  const t = useContent().included

  return (
    <Section id={sectionIds.included} heading={t}>
      {/* En escritorio van tres arriba y dos abajo. */}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {t.cards.map((card, index) => {
          const Icon = cardIcons[card.icon]
          return (
            <li
              key={card.title}
              className={cn(
                'rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/40 sm:max-lg:last:col-span-2',
                index < 3 ? 'lg:col-span-2' : 'lg:col-span-3',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-violet-600/30">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                {card.badge && <Tag>{card.badge}</Tag>}
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-muted">{card.description}</p>
            </li>
          )
        })}
      </ul>

      <Workflow />

      <p className="mt-12 text-ink-soft sm:mt-16">
        {t.doubts}{' '}
        <a href={`#${sectionIds.faq}`} className={cn('inline-flex items-center gap-1.5', textLink)}>
          {t.faqLink}
          <ArrowRight aria-hidden="true" className="size-4" />
        </a>
      </p>
    </Section>
  )
}

/** Línea de tiempo: vertical en móvil, horizontal en escritorio. */
function Workflow() {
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
                    <ButtonLink href={quoteHref}>{quote.open}</ButtonLink>
                    <a href={`mailto:${site.email}`} className={cn('text-sm', textLink)}>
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
