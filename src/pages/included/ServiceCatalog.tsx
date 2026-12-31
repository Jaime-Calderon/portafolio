import {
  ArrowRight,
  CalendarDays,
  Check,
  CreditCard,
  Gift,
  ListChecks,
  MonitorSmartphone,
  Plus,
  ReceiptText,
  ShoppingBag,
  Store,
  type LucideIcon,
} from 'lucide-react'
import { AccordionItem } from '../../components/ui/AccordionItem.tsx'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { textLink } from '../../components/ui/button-styles.ts'
import { catalogTitleId, pricedFocusOrder, pricing, type DemoId, type PricedFocus } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { demoHref } from '../../lib/demo-route.ts'
import { pageHref } from '../../lib/page-route.ts'

const icons: Record<PricedFocus, LucideIcon> = {
  internal: ListChecks,
  admin: ReceiptText,
  pos: Store,
  loyalty: Gift,
  agenda: CalendarDays,
  store: ShoppingBag,
  payments: CreditCard,
}

/** Áreas que ya tienen una demo para verlas funcionando. */
const demos: Partial<Record<PricedFocus, DemoId>> = {
  internal: 'production',
  pos: 'pos',
  loyalty: 'rewards',
  agenda: 'booking',
}

interface Service {
  name: string
  description: string
}

/**
 * Servicios por área, con las mismas opciones de "Cotizar": los nombres salen de quote.ts, los extras
 * de cada área de pricing.ts y las descripciones de included.ts.
 */
export function ServiceCatalog() {
  const { included, quote, projects } = useContent()
  const { catalog: t } = included
  const { focuses, functions, platforms, domain, wishes } = quote.project

  return (
    <>
      <h3
        id={catalogTitleId}
        tabIndex={-1}
        className="mt-16 text-2xl font-bold tracking-tight text-ink outline-none sm:mt-20"
      >
        {t.title}
      </h3>
      <p className="mt-3 max-w-2xl text-pretty text-muted">{t.description}</p>

      <ul className="mt-8 grid gap-3">
        {pricedFocusOrder.map((focus) => {
          const area = t.areas[focus]
          const demo = demos[focus]
          const { extras } = pricing.focuses[focus]
          return (
            <AccordionItem
              key={focus}
              heading="h4"
              title={<AreaTitle icon={icons[focus]} name={focuses.options[focus]} description={area.description} />}
            >
              <ServiceList
                label={functions.includedLabel}
                icon={Check}
                items={functions.included[focus].map((name, index) => ({ name, description: area.included[index] }))}
              />
              {extras.length > 0 && (
                <ServiceList
                  label={functions.extrasLabel}
                  icon={Plus}
                  items={extras.map(({ id }) => ({ name: functions.extras[id], description: t.extras[id] }))}
                />
              )}
              {demo && (
                <a href={demoHref(demo)} className={cn(textLink, 'mt-6')}>
                  {projects.viewDemo}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
              )}
            </AccordionItem>
          )
        })}

        <AccordionItem
          heading="h4"
          title={<AreaTitle icon={MonitorSmartphone} name={platforms.title} description={platforms.hint} />}
        >
          <ServiceList
            icon={Check}
            items={[
              { name: platforms.options.web, description: t.platforms.web },
              { name: platforms.options.ios, description: t.platforms.ios },
              { name: platforms.options.android, description: t.platforms.android },
              { name: domain.options.own.label, description: t.platforms.ownDomain },
            ]}
          />
        </AccordionItem>
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-2xl bg-accent-soft/40 p-5 sm:p-6">
        <div>
          <p className="font-bold text-ink">{wishes.title}</p>
          <p className="mt-1 text-sm text-ink-soft">{t.missing}</p>
        </div>
        <ButtonLink href={pageHref.quote} className="max-sm:w-full">
          {quote.open}
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </div>
    </>
  )
}

function AreaTitle({ icon: Icon, name, description }: Service & { icon: LucideIcon }) {
  return (
    <span className="flex items-center gap-4">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-soft-ink">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block">{name}</span>
        <span className="mt-0.5 block text-sm font-normal text-pretty text-muted">{description}</span>
      </span>
    </span>
  )
}

function ServiceList({ label, icon: Icon, items }: { label?: string; icon: LucideIcon; items: readonly Service[] }) {
  return (
    <div className="mt-2 border-t border-line pt-5 not-first:mt-6">
      {label && <p className="mb-4 text-xs font-bold tracking-[0.15em] text-accent uppercase">{label}</p>}
      <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.name} className="flex items-start gap-2.5">
            <Icon aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
            <div className="min-w-0">
              <p className="font-semibold text-ink">{item.name}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-pretty text-muted">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
