import { Check, CircleCheckBig, FolderOpen } from 'lucide-react'
import type { ReactNode, Ref } from 'react'
import { Button, ButtonLink } from '../../components/ui/Button.tsx'
import { useFormatters } from '../../hooks/useFormatters.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { pageHref } from '../../lib/page-route.ts'
import { fitOf, toPrepare, type Answers, type Quote, type Selection } from './quote-model.ts'
import { dataLabel, dateLabel, shortProject, toQuoteLabels } from './quote-text.ts'

/** Pantalla de gracias: a qué correo escribo, el resumen y qué tener listo para la videollamada. */
export function QuoteThanks({
  headingRef,
  answers,
  selection,
  quote,
  unsure,
  isTest,
  onRestart,
}: {
  headingRef: Ref<HTMLHeadingElement>
  answers: Answers
  selection: Selection
  quote: Quote
  unsure: boolean
  /** Prueba local sin Firebase: se avisa que no se guardó. */
  isTest: boolean
  onRestart: () => void
}) {
  const allContent = useContent()
  const content = allContent.quote
  const { success: t, total, time, look } = content
  const { money } = useFormatters()
  const isRange = !unsure && quote.status === 'range'
  const toQuote = toQuoteLabels(selection, answers.data, isRange, content)
  const data = dataLabel(answers.data, content)
  const date = answers.neededBy && dateLabel(answers.neededBy, allContent)
  const hasToQuote = toQuote.length > 0
  // Si la fecha es antes de lo normal, va en "por cotizar" y no se repite abajo.
  const isRush = fitOf(answers.neededBy, isRange ? quote.weeks : null) === 'rush'
  if (isRush) toQuote.push(time.toQuote(date))

  return (
    <div className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-violet-600/30 motion-safe:animate-pop">
          <CircleCheckBig aria-hidden="true" className="size-7" />
        </span>
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="mt-5 text-3xl font-bold tracking-tight text-balance break-words text-ink outline-none sm:text-4xl"
        >
          {t.title(answers.name.trim())}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-pretty text-muted">{t.description}</p>
        <p className="mt-1 font-semibold break-words text-ink">{answers.email.trim()}</p>
        {isTest && (
          <p className="mx-auto mt-5 max-w-md rounded-xl border border-dashed border-line-strong px-4 py-3 text-sm text-pretty text-chart-warn-ink">
            {t.testNote}
          </p>
        )}
      </div>

      <div className="mt-10 grid items-start gap-5 md:grid-cols-2">
        {/* ─── Resumen ─── */}
        <section className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
          <h4 className="text-lg font-bold text-ink">{t.recap}</h4>
          <dl className="mt-4 grid gap-3">
            <Row label={t.labels.business}>{answers.business.trim()}</Row>
            <Row label={t.labels.project}>{shortProject(answers, selection, content)}</Row>
            {data && <Row label={t.labels.data}>{data}</Row>}
            <Row label={t.labels.cost}>
              {isRange ? `${money(quote.min)} ${total.to} ${money(quote.max)} MXN` : t.later}
              {isRange && (
                <span className="mt-1 block font-normal text-pretty text-ink-soft">
                  <strong className="font-bold text-ink">{total.disclaimer.title}</strong> {total.disclaimer.text}
                </span>
              )}
            </Row>
            {isRange && quote.weeks && (
              <Row label={t.labels.time}>{time.short(quote.weeks.min, quote.weeks.max)}</Row>
            )}
            {toQuote.length > 0 && <Row label={t.labels.toQuote}>{toQuote.join(', ')}</Row>}
            {date && !isRush && <Row label={t.labels.date}>{date}</Row>}
          </dl>
        </section>

        {/* ─── Para la videollamada ─── */}
        <section className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
          <h4 className="text-lg font-bold text-ink">{t.prepare}</h4>
          <p className="mt-4 flex gap-3 rounded-2xl bg-accent-soft p-4 text-sm leading-relaxed font-medium text-pretty text-ink-soft">
            <FolderOpen aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
            {look.material}
          </p>
          <ul className="mt-4 grid gap-3">
            {toPrepare(answers, hasToQuote).map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" strokeWidth={3} />
                {t.prepareItems[item]}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href={pageHref.demos} className="max-sm:w-full">
          {t.demos}
        </ButtonLink>
        <Button variant="secondary" className="max-sm:w-full" onClick={onRestart}>
          {t.again}
        </Button>
      </div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-muted">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium break-words text-ink">{children}</dd>
    </div>
  )
}
