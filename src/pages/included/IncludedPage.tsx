import { ArrowRight, Eye, FolderInput, GraduationCap, LifeBuoy, Lock, Printer, type LucideIcon } from 'lucide-react'
import { pageContainer } from '../../components/layout/page-styles.ts'
import { PageHeader } from '../../components/layout/PageHeader.tsx'
import { PageView } from '../../components/layout/PageView.tsx'
import { textLink } from '../../components/ui/button-styles.ts'
import { IconBadge } from '../../components/ui/IconBadge.tsx'
import { Tag } from '../../components/ui/Tag.tsx'
import { catalogTitleId, pageTitleIds, type IncludedIcon } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { pageHref, useIsCatalog, usePage } from '../../lib/page-route.ts'
import { ServiceCatalog } from './ServiceCatalog.tsx'
import { Workflow } from './Workflow.tsx'

const icons: Record<IncludedIcon, LucideIcon> = {
  transfer: FolderInput,
  preview: Eye,
  training: GraduationCap,
  support: LifeBuoy,
  privacy: Lock,
  hardware: Printer,
}

/** Página "Qué incluye" (#que-incluye): lo que recibe el cliente, los servicios por área, cómo trabajamos y el paso a las preguntas. */
export function IncludedPage() {
  const isOpen = usePage() === 'included'
  const isCatalog = useIsCatalog()
  const t = useContent().included

  return (
    <PageView isOpen={isOpen} titleId={pageTitleIds.included} startId={isCatalog ? catalogTitleId : undefined}>
      <div className={cn(pageContainer, 'pt-8 pb-16 lg:pt-12')}>
        <PageHeader id={pageTitleIds.included} eyebrow={t.eyebrow} title={t.title} description={t.description} />

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.cards.map((card) => (
            <li
              key={card.title}
              className="rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/40"
            >
              <div className="flex items-start justify-between gap-3">
                <IconBadge icon={icons[card.icon]} />
                {card.badge && <Tag>{card.badge}</Tag>}
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-muted">{card.description}</p>
            </li>
          ))}
        </ul>

        <ServiceCatalog />

        <Workflow />

        <p className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-8 text-ink-soft">
          {t.doubts}
          <a href={pageHref.faq} className={textLink}>
            {t.faqLink}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </p>
      </div>
    </PageView>
  )
}
