import { Mail } from 'lucide-react'
import { pageContainer } from '../../components/layout/page-styles.ts'
import { PageHeader } from '../../components/layout/PageHeader.tsx'
import { PageView } from '../../components/layout/PageView.tsx'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { pageTitleIds, site } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { usePage } from '../../lib/page-route.ts'

/** Aviso de privacidad (#privacidad). Se llega desde el pie de la principal y desde "Cotizar". */
export function PrivacyPage() {
  const isOpen = usePage() === 'privacy'
  const { privacy: t } = useContent()

  return (
    <PageView isOpen={isOpen} titleId={pageTitleIds.privacy}>
      <div className={cn(pageContainer, 'pt-8 pb-16 lg:pt-12')}>
        <PageHeader id={pageTitleIds.privacy} title={t.title} description={t.description} />
        <p className="mt-3 text-sm text-muted">{t.updated}</p>

        <div className="mt-10 grid max-w-3xl gap-9">
          {t.sections.map((section) => (
            <section key={section.title}>
              <h3 className="text-lg font-bold text-ink">{section.title}</h3>
              <div className="mt-3 grid gap-3 leading-relaxed break-words text-pretty text-ink-soft">
                {section.body.map((block, index) =>
                  typeof block === 'string' ? (
                    <p key={index}>{block}</p>
                  ) : (
                    <ul key={index} className="grid list-disc gap-2 pl-5 marker:text-accent">
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 max-w-3xl border-t border-line pt-8">
          <ButtonLink
            href={`mailto:${site.email}?subject=${encodeURIComponent(t.emailSubject)}`}
            variant="secondary"
            className="max-sm:w-full"
          >
            <Mail aria-hidden="true" className="size-4" />
            {t.emailCta}
          </ButtonLink>
        </div>
      </div>
    </PageView>
  )
}
