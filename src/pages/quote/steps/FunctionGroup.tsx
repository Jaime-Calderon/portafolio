import { Check } from 'lucide-react'
import { Chevron } from '../../../components/ui/Chevron.tsx'
import { pricing, type PricedFocus } from '../../../content/index.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { keepInView } from '../../../lib/keep-in-view.ts'
import { OptionCard } from '../form-fields.tsx'
import type { Selection } from '../quote-model.ts'

/** Un enfoque desplegable: lo que ya incluye y los extras que se le pueden agregar. */
export function FunctionGroup({
  id,
  focus,
  selection,
  isOpen,
  onOpen,
  onToggle,
}: {
  id: string
  focus: PricedFocus
  selection: Selection
  isOpen: boolean
  onOpen: (isOpen: boolean) => void
  onToggle: (extra: Selection['extras'][number]) => void
}) {
  const { focuses, functions: t } = useContent().quote.project
  const titleId = `${id}-functions-${focus}`
  const { extras } = pricing.focuses[focus]
  const chosen = extras.filter((extra) => selection.extras.includes(extra.id)).length
  const status = chosen > 0 ? t.chosen(chosen) : extras.length > 0 ? t.available(extras.length) : t.complete

  return (
    <div
      className={cn(
        'min-w-0 overflow-hidden rounded-2xl border transition-colors motion-safe:animate-fade-up',
        isOpen ? 'border-accent/50' : 'border-line',
      )}
    >
      <h5>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={`${titleId}-panel`}
          onClick={(event) => {
            onOpen(!isOpen)
            keepInView(event.currentTarget)
          }}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors -outline-offset-2 hover:bg-surface-muted/60"
        >
          <span className="min-w-0 grow">
            <span id={titleId} className="block text-sm font-bold text-ink">
              {focuses.options[focus]}
            </span>
            <span className={cn('mt-0.5 block text-xs', chosen > 0 ? 'font-semibold text-accent' : 'text-muted')}>
              {status}
            </span>
          </span>
          <Chevron isOpen={isOpen} />
        </button>
      </h5>

      <fieldset
        id={`${titleId}-panel`}
        hidden={!isOpen}
        aria-labelledby={titleId}
        className="min-w-0 px-4 pt-1 pb-4 motion-safe:animate-fade-up"
      >
        {focus === 'loyalty' && (
          <p className="mb-3 text-sm text-muted">
            {t.loyaltyNote[selection.users.includes('clients') ? 'clients' : 'business']}
          </p>
        )}
        <p className="text-xs font-semibold text-muted">{t.includedLabel}</p>
        <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5">
          {t.included[focus].map((item) => (
            <li key={item} className="flex items-center gap-1.5 text-sm font-medium text-ink-soft">
              <Check aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={3} />
              {item}
            </li>
          ))}
        </ul>
        {extras.length > 0 && (
          <>
            <p className="mt-4 text-xs font-semibold text-muted">{t.extrasLabel}</p>
            <div className="mt-2 grid gap-2">
              {extras.map((extra) => (
                <OptionCard
                  key={extra.id}
                  type="checkbox"
                  name={`${id}-extras`}
                  label={t.extras[extra.id]}
                  checked={selection.extras.includes(extra.id)}
                  onToggle={() => onToggle(extra.id)}
                />
              ))}
            </div>
          </>
        )}
      </fieldset>
    </div>
  )
}
