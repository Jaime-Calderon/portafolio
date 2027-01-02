import { useEffect, useRef, useState } from 'react'
import { useFormatters } from '../../hooks/useFormatters.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import type { DataTransfer, Quote, Removed, Selection } from './quote-model.ts'
import { listItems, type ListItem } from './quote-text.ts'
import { RollingRange } from './RollingNumber.tsx'

/** Barra fija abajo, como la caja del súper: lo elegido, el rango y el aviso de que es un estimado. */
export function QuoteTotal({
  selection,
  data,
  quote,
  unsure,
  removed,
  onChange,
}: {
  selection: Selection
  data: DataTransfer
  quote: Quote
  /** Avanzó sin cotizar: se ve la lista, pero no el rango. */
  unsure: boolean
  /** Lo que el último cambio quitó de rebote. */
  removed: Removed | null
  /** Regresa a la selección; no se pasa en el paso donde se elige. */
  onChange?: () => void
}) {
  const content = useContent()
  const t = content.quote
  const { money } = useFormatters()
  const listNames = new Intl.ListFormat(content.demos.locale)
  const isRange = !unsure && quote.status === 'range'
  const items = listItems(selection, data, isRange, t)

  // ─── Textos según el estado ───
  const missing = t.total.missing(listNames.format(quote.missing.map((key) => t.total.missingNames[key])))
  const usualTime = quote.weeks ? t.time.usual(quote.weeks.min, quote.weeks.max) : ''
  const pending = unsure ? t.total.unsure : quote.status === 'quote' ? t.total.toQuote : missing
  const price = quote.isFrom
    ? t.total.announceFrom(money(quote.min))
    : t.total.announce(money(quote.min), money(quote.max))
  const spoken = useSettled(isRange ? `${price} ${usualTime}.` : pending)

  const { focuses, functions } = t.project
  const notice = removed
    ? [
        removed.focuses.length > 0 &&
          t.project.removed.focuses(
            listNames.format(removed.focuses.map((focus) => focuses.options[focus])),
            removed.focuses.length,
          ),
        removed.extras.length > 0 &&
          t.project.removed.extras(
            listNames.format(removed.extras.map((extra) => functions.extras[extra])),
            removed.extras.length,
          ),
        removed.domain && t.project.removed.domain,
      ]
        .filter(Boolean)
        .join(' ')
    : ''

  return (
    // En pantallas muy bajitas (o con mucho zoom) deja de ir fija, para no tapar el formulario.
    <div className="sticky bottom-0 z-20 border-t border-line bg-canvas/90 backdrop-blur-xl [@media(max-height:32rem)]:static">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-8 gap-y-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-6 sm:py-4 lg:px-8">
        <div className="min-w-0">
          <output className="block text-sm font-medium text-chart-warn-ink">
            {notice && <span className="mb-2 block motion-safe:animate-fade-up">{notice}</span>}
          </output>
          <div className="flex items-start gap-3">
            {items.length > 0 ? (
              <ItemList items={items} label={t.total.listLabel} toQuote={t.total.toQuote} />
            ) : (
              <p className="py-1 text-sm text-muted">{t.total.empty}</p>
            )}
            {onChange && (
              <button
                type="button"
                onClick={onChange}
                className="shrink-0 rounded-full px-2 py-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                {t.total.change}
              </button>
            )}
          </div>
        </div>

        <div
          className={cn(
            'relative overflow-hidden rounded-2xl px-5 py-2.5 transition-colors sm:row-span-2 sm:w-80 sm:py-3.5',
            isRange
              ? 'bg-brand text-white shadow-lg shadow-violet-600/30'
              : 'border border-dashed border-line-strong text-ink-soft',
          )}
        >
          {isRange ? (
            <>
              {/* La key repite el destello cada vez que el rango llega a otro millar. */}
              <span
                key={Math.floor(quote.min / 1000)}
                aria-hidden="true"
                className="absolute inset-0 bg-white opacity-0 motion-safe:animate-flash"
              />
              <span aria-hidden="true" className="block text-xs font-medium text-white/90">
                {t.total.oneTime}
              </span>
              <RollingRange
                min={quote.min}
                max={quote.max}
                to={t.total.to}
                from={quote.isFrom ? t.total.from : undefined}
                className="mt-0.5 text-2xl"
              />
              <span aria-hidden="true" className="mt-0.5 block text-xs font-medium text-white/90">
                {usualTime}
              </span>
            </>
          ) : (
            <span aria-hidden="true" className="flex items-center text-sm font-semibold sm:min-h-12">
              {pending}
            </span>
          )}
          <output className="sr-only">{spoken}</output>
        </div>

        <div className="text-xs text-pretty text-muted">
          {isRange && (
            <p className="mb-0.5 text-sm text-ink-soft">
              <strong className="font-bold text-ink">{t.total.disclaimer.title}</strong> {t.total.disclaimer.text}
            </p>
          )}
          <p>{t.total.note}</p>
        </div>
      </div>
    </div>
  )
}

/** Lo elegido. En celular va en una línea que se desliza y sigue a lo último que se agregó. */
function ItemList({ items, label, toQuote }: { items: ListItem[]; label: string; toQuote: string }) {
  const listRef = useRef<HTMLUListElement>(null)
  const known = useRef<ReadonlySet<string>>(new Set())

  useEffect(() => {
    const added = items.findLastIndex((item) => !known.current.has(item.id))
    known.current = new Set(items.map((item) => item.id))
    const list = listRef.current
    const node = list?.children[added]
    if (!list || !(node instanceof HTMLElement)) return
    list.scrollTo({ left: node.offsetLeft - 24, top: node.offsetTop })
  }, [items])

  return (
    <ul
      ref={listRef}
      aria-label={label}
      className="relative flex min-w-0 grow gap-1.5 overflow-x-auto [scrollbar-width:thin] motion-safe:scroll-smooth sm:max-h-23 sm:flex-wrap sm:overflow-x-visible sm:overflow-y-auto"
    >
      {items.map((item) => (
        <li
          key={item.id}
          className={cn(
            'max-w-64 shrink-0 truncate rounded-full border px-3 py-1 text-xs font-semibold motion-safe:animate-pop',
            item.toQuote
              ? 'border-dashed border-line-strong text-ink-soft'
              : 'border-transparent bg-accent-soft text-accent-soft-ink',
          )}
        >
          {item.toQuote ? `${toQuote}: ${item.label}` : item.label}
        </li>
      ))}
    </ul>
  )
}

/** El texto cuando lleva un momento sin cambiar: así no se anuncia cada opción que se pica. */
function useSettled(text: string): string {
  const [settled, setSettled] = useState('')
  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(text), 900)
    return () => window.clearTimeout(timer)
  }, [text])
  return settled
}
