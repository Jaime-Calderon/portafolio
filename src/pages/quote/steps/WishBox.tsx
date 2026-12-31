import { Plus, X } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '../../../components/ui/Button.tsx'
import { pricedFocusOrder, type QuoteWish } from '../../../content/index.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { inputClasses } from '../form-fields.tsx'
import { addWish, emptyWish, removeWish, wishLimits, type Selection } from '../quote-model.ts'

/** "¿No encuentras lo que buscas?": hasta cinco funciones pedidas con sus palabras. */
export function WishBox({
  id,
  selection,
  draft,
  onDraft,
  onChange,
}: {
  id: string
  selection: Selection
  draft: QuoteWish
  onDraft: (draft: QuoteWish) => void
  onChange: (selection: Selection) => void
}) {
  const { wishes: t, focuses } = useContent().quote.project
  const sectionRef = useRef<HTMLElement>(null)
  const isFull = selection.wishes.length >= wishLimits.count

  /** Tras agregar o quitar, el foco sigue en esta caja aunque el botón ya no exista. */
  const keepFocus = () =>
    requestAnimationFrame(() => {
      const input = document.getElementById(`${id}-wish`)
      ;(input ?? sectionRef.current)?.focus()
    })

  const add = () => {
    if (draft.text.trim()) {
      onChange(addWish(selection, draft))
      onDraft(emptyWish)
    }
    keepFocus()
  }

  return (
    <section
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby={`${id}-wish-title`}
      className="mt-5 rounded-3xl border border-line bg-surface p-5 outline-none"
    >
      <h4 id={`${id}-wish-title`} className="text-lg font-bold text-ink">
        {t.title}
      </h4>
      <p className="mt-1 text-sm text-muted">{isFull ? t.full : t.hint}</p>

      {!isFull && (
        <div className="mt-4 grid items-end gap-3 @2xl:grid-cols-[minmax(0,1fr)_16rem_auto]">
          <div>
            <label htmlFor={`${id}-wish`} className="text-sm font-semibold text-ink-soft">
              {t.label}
            </label>
            <input
              id={`${id}-wish`}
              type="text"
              value={draft.text}
              placeholder={t.placeholder}
              maxLength={wishLimits.text}
              onChange={(event) => onDraft({ ...draft, text: event.target.value })}
              // Enter agrega la función en lugar de pasar al siguiente paso.
              onKeyDown={(event) => {
                if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
                event.preventDefault()
                add()
              }}
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor={`${id}-wish-focus`} className="text-sm font-semibold text-ink-soft">
              {t.focusLabel}
            </label>
            <select
              id={`${id}-wish-focus`}
              value={draft.focus}
              onChange={(event) => {
                const focus = pricedFocusOrder.find((item) => item === event.target.value) ?? 'none'
                onDraft({ ...draft, focus })
              }}
              className={cn(inputClasses, 'h-12.5 py-0 *:bg-surface')}
            >
              <option value="none">{t.focusNone}</option>
              {pricedFocusOrder.map((focus) => (
                <option key={focus} value={focus}>
                  {focuses.options[focus]}
                </option>
              ))}
            </select>
          </div>
          <Button variant="secondary" className="h-12.5" onClick={add}>
            <Plus aria-hidden="true" className="size-4" />
            {t.add}
          </Button>
        </div>
      )}

      {selection.wishes.length > 0 && (
        <ul aria-label={t.listLabel} className="mt-4 flex flex-wrap gap-2">
          {selection.wishes.map((wish, index) => (
            <li
              key={`${index}-${wish.text}`}
              className="flex max-w-full items-center gap-2 rounded-2xl border border-dashed border-line-strong py-1 pr-1 pl-4 text-sm font-medium text-ink motion-safe:animate-pop"
            >
              <span className="min-w-0 break-words">
                {wish.text}
                {wish.focus !== 'none' && (
                  <span className="font-normal text-muted"> · {focuses.options[wish.focus]}</span>
                )}
              </span>
              <button
                type="button"
                aria-label={t.remove(wish.text)}
                onClick={() => {
                  onChange(removeWish(selection, index))
                  keepFocus()
                }}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-accent-soft-ink"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <output className="sr-only">{selection.wishes.map((wish) => wish.text).join(', ')}</output>
    </section>
  )
}
