import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import { Section } from '../../components/layout/Section.tsx'
import { pricing, sectionIds, type FaqItem } from '../../content/index.ts'
import { useFormatters } from '../../hooks/useFormatters.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'

/** Preguntas frecuentes. No sale en el menú: se llega desde "Qué incluye" y desde el pie de página. */
export function Faq() {
  const t = useContent().faq
  const { money } = useFormatters()

  return (
    <Section id={sectionIds.faq} heading={t}>
      <ul className="grid max-w-3xl gap-3">
        {t.items(money(pricing.monthly)).map((item, index) => (
          // Con el lugar como key, la pregunta abierta sigue abierta al cambiar de idioma.
          <Question key={index} {...item} />
        ))}
      </ul>
    </Section>
  )
}

function Question({ question, answer }: FaqItem) {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <li
      className={cn(
        'rounded-2xl border bg-surface transition-colors duration-300',
        isOpen ? 'border-accent/50' : 'border-line hover:border-accent/40',
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left font-bold text-ink sm:px-6"
        >
          <span className="min-w-0 grow">{question}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn('size-5 shrink-0 text-muted transition-transform duration-300', isOpen && 'rotate-180')}
          />
        </button>
      </h3>
      <p id={id} hidden={!isOpen} className="px-5 pb-5 leading-relaxed text-pretty text-muted sm:px-6">
        {answer}
      </p>
    </li>
  )
}
