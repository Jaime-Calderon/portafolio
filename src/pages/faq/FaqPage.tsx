import { ArrowRight, Send } from 'lucide-react'
import { pageContainer } from '../../components/layout/page-styles.ts'
import { PageHeader } from '../../components/layout/PageHeader.tsx'
import { PageView } from '../../components/layout/PageView.tsx'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { pageTitleIds, pricing, site } from '../../content/index.ts'
import { useFormatters } from '../../hooks/useFormatters.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { pageHref, usePage } from '../../lib/page-route.ts'
import { Question } from './Question.tsx'

/** Página de preguntas frecuentes (#preguntas). Al final, a dónde ir si falta la tuya o ya no hay dudas. */
export function FaqPage() {
  const isOpen = usePage() === 'faq'
  const { faq: t, contact, quote } = useContent()
  const { money } = useFormatters()

  return (
    <PageView isOpen={isOpen} titleId={pageTitleIds.faq}>
      <div className={cn(pageContainer, 'pt-8 pb-16 lg:pt-12')}>
        <PageHeader id={pageTitleIds.faq} title={t.title} description={t.description} />

        <ul className="mt-10 grid max-w-3xl gap-3">
          {t.items(money(pricing.monthly)).map((item, index) => (
            // Con el lugar como key, la pregunta abierta sigue abierta al cambiar de idioma.
            <Question key={index} {...item} />
          ))}
        </ul>

        <div className="mt-10 max-w-3xl border-t border-line pt-8">
          <h3 className="text-lg font-bold text-ink">{t.more}</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${site.email}`} variant="secondary" className="max-sm:grow">
              <Send aria-hidden="true" className="size-4" />
              {contact.emailCta}
            </ButtonLink>
            <ButtonLink href={pageHref.quote} className="max-sm:grow">
              {quote.open}
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </PageView>
  )
}
