import { ArrowRight, Check, CodeXml, Layers, MapPin } from 'lucide-react'
import { Section } from '../../components/layout/Section.tsx'
import { textLink } from '../../components/ui/button-styles.ts'
import { Card } from '../../components/ui/Card.tsx'
import { Tag } from '../../components/ui/Tag.tsx'
import { sectionIds, site } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { catalogHref } from '../../lib/page-route.ts'

/** Información básica: ubicación, lenguajes de programación y servicios. */
export function About() {
  const t = useContent()
  const services = [t.services.custom.title, ...t.services.items.map((service) => service.title)]

  return (
    <Section id={sectionIds.about} heading={t.about} tone="alt">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="grid gap-6">
          <Card icon={MapPin} title={t.about.locationLabel}>
            <p className="text-xl font-semibold text-ink">{t.about.location}</p>
          </Card>

          <Card icon={CodeXml} title={t.about.languagesLabel}>
            <ul className="flex flex-wrap gap-2">
              {site.programmingLanguages.map((language) => (
                <li key={language}>
                  <Tag>{language}</Tag>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card icon={Layers} title={t.about.servicesLabel}>
          <ul className="space-y-2.5">
            {services.map((service) => (
              <li key={service} className="flex items-start gap-2.5 text-ink-soft">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>{service}</span>
              </li>
            ))}
          </ul>
          <a href={catalogHref} className={cn(textLink, 'mt-5')}>
            <span>
              {t.services.more}
              <span className="sr-only">: {t.included.catalog.title}</span>
            </span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </Card>
      </div>
    </Section>
  )
}
