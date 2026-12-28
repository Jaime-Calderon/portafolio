import { Gift, Globe, Smartphone, TabletSmartphone, type LucideIcon } from 'lucide-react'
import { Section } from '../../components/layout/Section.tsx'
import { IconBadge } from '../../components/ui/IconBadge.tsx'
import { Tag } from '../../components/ui/Tag.tsx'
import { sectionIds, type ServiceIcon } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'

const icons: Record<ServiceIcon, LucideIcon> = {
  web: Globe,
  ios: Smartphone,
  android: TabletSmartphone,
  loyalty: Gift,
}

/** Sección de servicios: una tarjeta por servicio con su ícono y tecnologías. */
export function Services() {
  const t = useContent()

  return (
    <Section id={sectionIds.services} heading={t.services}>
      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {t.services.items.map((service) => (
          <li
            key={service.title}
            className="flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/40"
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
