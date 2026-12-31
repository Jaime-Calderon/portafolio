import { ArrowRight, Check, Globe, Smartphone, Sparkles, TabletSmartphone, TrendingUp, type LucideIcon } from 'lucide-react'
import { Section } from '../../components/layout/Section.tsx'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { IconBadge } from '../../components/ui/IconBadge.tsx'
import { Tag } from '../../components/ui/Tag.tsx'
import { sectionIds, type ServiceIcon } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { catalogHref, pageHref } from '../../lib/page-route.ts'

const icons: Record<ServiceIcon, LucideIcon> = {
  web: Globe,
  ios: Smartphone,
  android: TabletSmartphone,
}

/** Sección de servicios: lo que se puede resolver a la medida y una tarjeta por servicio. */
export function Services() {
  const t = useContent()
  const { custom } = t.services

  return (
    <Section id={sectionIds.services} heading={t.services}>
      <div className="rounded-3xl border border-accent/30 bg-surface p-6 sm:p-10">
        <IconBadge icon={Sparkles} />
        <h3 className="mt-5 text-xl font-bold text-balance text-ink sm:text-2xl">{custom.title}</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-pretty text-muted">{custom.description}</p>
        <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {custom.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-ink-soft">
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex gap-4 rounded-2xl bg-accent-soft/40 p-5 sm:p-6">
          <TrendingUp aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
          <div>
            <h4 className="font-bold text-ink">{custom.records.title}</h4>
            <p className="mt-2 max-w-3xl leading-relaxed text-pretty text-ink-soft">{custom.records.description}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={catalogHref} className="max-sm:w-full">
            <span>
              {t.services.more}
              <span className="sr-only">: {t.included.catalog.title}</span>
            </span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
          <ButtonLink href={pageHref.demos} variant="secondary" className="max-sm:w-full">
            {custom.cta}
          </ButtonLink>
        </div>
      </div>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.services.items.map((service) => (
          <li
            key={service.title}
            className="flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/40 sm:max-lg:last:col-span-2"
          >
            <IconBadge icon={icons[service.icon]} />
            <h3 className="mt-5 text-lg font-bold text-ink">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
            {service.tags.length > 0 && (
              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {service.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
