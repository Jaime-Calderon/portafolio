import { Check, Clock, Info } from 'lucide-react'
import type { ReactNode } from 'react'
import { pricing } from '../../../content/index.ts'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { MonthlyNotice } from '../MonthlyNotice.tsx'
import { fitOf, hasThirdPartyCosts, type Answers, type Quote, type Selection } from '../quote-model.ts'
import {
  dataLabel,
  dateLabel,
  focusBlocks,
  lookLabels,
  platformLabels,
  toQuoteLabels,
  userLabels,
} from '../quote-text.ts'
import { RollingRange } from '../RollingNumber.tsx'

/** Último paso: lo que quiere, cuánto costaría, las condiciones y lo que sigue. */
export function SummaryStep({
  answers,
  selection,
  quote,
  unsure,
  onChange,
}: {
  answers: Answers
  selection: Selection
  quote: Quote
  unsure: boolean
  onChange: () => void
}) {
  const content = useContent()
  const { summary: t, start, total, time } = content.quote
  const { money, number } = useFormatters()
  const isReview = answers.stage === 'existing'
  const isRange = !unsure && quote.status === 'range'

  const platforms = platformLabels(selection, content.quote)
  const blocks = focusBlocks(selection, content.quote)
  const data = dataLabel(answers.data, content.quote)
  const look = isReview ? [] : lookLabels(answers, content.quote)
  /** Lo que no tiene precio va junto al rango, para que se vea que falta sumarlo. */
  const toQuote = toQuoteLabels(selection, answers.data, isRange, content.quote)
  const date = answers.neededBy && dateLabel(answers.neededBy, content)
  // Una fecha antes de lo normal también lleva precio aparte.
  if (fitOf(answers.neededBy, isRange ? quote.weeks : null) === 'rush') toQuote.push(time.toQuote(date))

  /** Si ya tiene plataforma todavía no hay precio, así que no se promete lo que incluye. */
  const support = quote.monthly > 0 ? t.supportMonthlyCondition(money(pricing.monthly)) : t.supportCondition
  const conditions = [
    isRange ? t.estimateCondition : t.noRangeCondition,
    !isReview && support,
    hasThirdPartyCosts(selection) && t.thirdPartyCondition,
    t.scopeCondition,
    !isReview && t.materialCondition,
    isRange && answers.data.sources.includes('sheets') && t.sheetsCondition(number(pricing.sheetRows)),
  ].filter((text) => text !== false)

  // "Cotiza" se omite: es lo que acaba de hacer.
  const steps = content.included.workflow.steps.filter((step) => step.icon !== 'quote')
  const nextSteps = isReview ? [t.reviewStep, ...steps] : steps

  return (
    <div className="grid items-start gap-5 lg:grid-cols-5 lg:grid-rows-[auto_1fr_auto]">
      {/* ─── Quieres ─── */}
      <Panel
        title={t.want}
        className="lg:col-span-3"
        action={
          <button
            type="button"
            onClick={onChange}
            className="rounded-full px-2 py-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            {total.change}
          </button>
        }
      >
        <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          {answers.stage && <Row label={t.stage}>{start.options[answers.stage].label}</Row>}
          {isReview ? (
            <>
              <Row label={t.need} wide>
                <span className="break-words whitespace-pre-line">{answers.need.trim()}</span>
              </Row>
              {answers.link.trim() && (
                <Row label={t.link} wide>
                  <span className="break-words">{answers.link.trim()}</span>
                </Row>
              )}
            </>
          ) : (
            <Row label={t.users}>{userLabels(selection, content.quote).join(', ')}</Row>
          )}
          {platforms.length > 0 && <Row label={t.platforms}>{platforms.join(', ')}</Row>}
          {blocks
            .filter((block) => !block.toQuote)
            .map((block) => (
              <Row key={block.id} label={block.title}>
                <CheckList items={block.functions} />
              </Row>
            ))}
          {data && <Row label={t.data}>{data}</Row>}
          {look.length > 0 && (
            <Row label={t.look}>
              <ul className="grid gap-1">
                {look.map((line) => (
                  <li key={line} className="break-words">
                    {line}
                  </li>
                ))}
              </ul>
            </Row>
          )}
          {date && <Row label={t.date}>{date}</Row>}
        </dl>
      </Panel>

      {/* ─── Cuánto costaría ─── */}
      <Panel title={t.cost} className="lg:col-span-2 lg:row-span-2">
        <div className="grid gap-4">
          {isRange && <RangeBox quote={quote} />}
          {(unsure || isReview) && <LaterBox {...(isReview ? t.review : t.unsure)} />}
          {toQuote.length > 0 && (
            <div className="rounded-2xl border border-dashed border-line-strong p-5">
              <p className="font-bold text-ink">{isRange ? t.toQuote.also : t.toQuote.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-pretty text-muted">{t.toQuote.text}</p>
              <ul className="mt-3 grid list-disc gap-1.5 pl-4 text-sm font-medium text-ink-soft marker:text-accent">
                {toQuote.map((text, index) => (
                  <li key={`${index}-${text}`} className="break-words">
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {quote.monthly > 0 && <MonthlyNotice />}
        </div>
      </Panel>

      {/* ─── Condiciones ─── */}
      <Panel title={t.conditions} className="lg:col-span-3">
        <ul className="grid list-disc gap-2 pl-4 text-sm leading-relaxed text-pretty text-ink-soft marker:text-accent">
          {conditions.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </Panel>

      {/* ─── Siguientes pasos: los mismos de la página "Qué incluye" ─── */}
      <Panel title={t.nextSteps} className="lg:col-span-5">
        <ol className={`grid gap-5 sm:grid-cols-2 ${isReview ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
          {nextSteps.map((step, index) => (
            <li key={step.title} className="flex gap-3">
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-bold text-accent-soft-ink"
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-ink">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>
    </div>
  )
}

// ─── Piezas ───

const brandBox = 'rounded-2xl bg-brand px-5 py-4 text-white shadow-lg shadow-violet-600/30'

function RangeBox({ quote }: { quote: Quote }) {
  const { summary, total, time } = useContent().quote
  const { money } = useFormatters()
  return (
    <div>
      <p className="text-sm leading-relaxed text-pretty text-ink-soft">{summary.rangeIntro}</p>
      <div className={`mt-3 ${brandBox}`}>
        <p aria-hidden="true" className="text-xs font-medium text-white/90">
          {total.oneTime}
        </p>
        <p className="mt-1">
          <span className="sr-only">
            {quote.isFrom ? total.announceFrom(money(quote.min)) : total.announce(money(quote.min), money(quote.max))}
          </span>
          <RollingRange
            min={quote.min}
            max={quote.max}
            to={total.to}
            from={quote.isFrom ? total.from : undefined}
            className="text-2xl sm:text-3xl"
          />
        </p>
        {quote.weeks && (
          <p className="mt-3 flex gap-2 border-t border-white/25 pt-3 text-sm font-medium">
            <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>
              {time.usual(quote.weeks.min, quote.weeks.max)}.
              <span className="block font-normal text-white/90">{time.from}</span>
            </span>
          </p>
        )}
      </div>
      <div className="mt-3 flex gap-3 rounded-2xl bg-accent-soft p-4 text-sm leading-relaxed text-pretty text-ink-soft">
        <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
        <p>
          <strong className="block text-base font-bold text-ink">{total.disclaimer.title}</strong>
          {total.disclaimer.text}
        </p>
      </div>
      <p className="mt-3 flex gap-2 text-sm leading-relaxed font-medium text-pretty text-ink-soft">
        <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" strokeWidth={3} />
        {summary.included}
      </p>
    </div>
  )
}

/** En lugar del rango, cuando el precio se ve en la videollamada. */
function LaterBox({ title, text }: { title: string; text: string }) {
  return (
    <div className={brandBox}>
      <p className="text-lg font-bold text-balance">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-pretty text-white/90">{text}</p>
    </div>
  )
}

function Panel({
  title,
  action,
  className = '',
  children,
}: {
  title: string
  action?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <section className={`rounded-3xl border border-line bg-surface p-5 sm:p-6 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <h4 className="text-lg font-bold text-ink">{title}</h4>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  )
}

/** `wide` ocupa las dos columnas: para textos largos. */
function Row({ label, wide = false, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={cn('min-w-0', wide && 'sm:col-span-2')}>
      <dt className="text-sm font-semibold text-ink">{label}</dt>
      <dd className="mt-1.5 text-sm text-ink-soft">{children}</dd>
    </div>
  )
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex min-w-0 items-start gap-1.5">
          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={3} />
          <span className="min-w-0 break-words">{item}</span>
        </li>
      ))}
    </ul>
  )
}
