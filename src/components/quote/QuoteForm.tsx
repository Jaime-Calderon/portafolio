import { ArrowLeft, ArrowRight, LoaderCircle, Send } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import type { QuoteContent, QuoteWish } from '../../content/index.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { isFirebaseConfigured, saveContactMessage, type ContactMessage } from '../../lib/firebase.ts'
import { useFormatters } from '../demos/demo-shared.ts'
import { Button } from '../ui/Button.tsx'
import { buttonClasses } from '../ui/button-styles.ts'
import { BusinessStep } from './BusinessStep.tsx'
import { OptionGrid, TextArea, TextField } from './form-fields.tsx'
import { LookStep } from './LookStep.tsx'
import {
  addWish,
  emptyAnswers,
  emptySelection,
  emptyWish,
  getQuote,
  limits,
  minDate,
  stageOrder,
  stepsFor,
  type Answers,
  type Change,
  type Quote,
  type QuoteStep,
  type Removed,
  type Selection,
} from './quote-model.ts'
import { buildMailto } from './quote-text.ts'
import { QuoteBuilder } from './QuoteBuilder.tsx'
import { QuoteSummary } from './QuoteSummary.tsx'
import { QuoteThanks } from './QuoteThanks.tsx'
import { QuoteTotal } from './QuoteTotal.tsx'
import { ReviewStep } from './ReviewStep.tsx'

/**
 * Formulario de "Cotizar". Primero pregunta qué quiere hacer: si es algo nuevo, arma el proyecto y ve
 * su rango; si ya tiene plataforma, cuenta qué necesita. Los dos caminos terminan en el resumen.
 * Guarda el mensaje en Firestore y da las gracias. Si no se pudo guardar, avisa y ofrece mandarlo por correo.
 */

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

const container = 'mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8'

type ErrorKey =
  | 'stage'
  | 'need'
  | 'data'
  | 'platform'
  | 'focus'
  | 'other'
  | 'business'
  | 'neededBy'
  | 'name'
  | 'email'
type Errors = Partial<Record<ErrorKey, string>>
type Status = 'editing' | 'sending' | 'sent'

/** En `npm run dev` sin Firebase se finge el envío, para poder ver la pantalla de gracias. */
const isTest = import.meta.env.DEV && !isFirebaseConfigured

/** Lo que falta en un paso, en el orden en que aparece en la pantalla. */
function validate(step: QuoteStep, selection: Selection, a: Answers, t: QuoteContent): Errors {
  const errors: Errors = {}
  if (step === 'start' && !a.stage) errors.stage = t.errors.pickOne
  if (step === 'review' && !a.need.trim()) errors.need = t.errors.other
  // Se pregunta en los dos caminos: quien contestó que sí tiene que decir dónde está su información.
  const asksData = step === 'review' || step === 'look'
  if (asksData && a.data.needed && a.data.sources.length === 0) errors.data = t.errors.data
  if (step === 'project') {
    // Sin plataforma la columna de enfoque está bloqueada: se pide primero lo primero.
    if (selection.platforms.length === 0) errors.platform = t.errors.platform
    else if (selection.focuses.length === 0) errors.focus = t.errors.focus
    if (selection.focuses.includes('other') && !selection.other.trim()) errors.other = t.errors.other
  }
  if (step === 'business') {
    if (!a.business.trim()) errors.business = t.errors.required
    if (a.neededBy && a.neededBy < minDate()) errors.neededBy = t.errors.date
  }
  if (step === 'details') {
    if (!a.name.trim()) errors.name = t.errors.required
    if (!a.email.trim()) errors.email = t.errors.required
    else if (!emailPattern.test(a.email.trim())) errors.email = t.errors.email
  }
  return errors
}

function buildMessage(
  selection: Selection,
  quote: Quote,
  unsure: boolean,
  answers: Answers,
  language: ContactMessage['language'],
): ContactMessage {
  const stage = answers.stage ?? 'idea'
  const isReview = stage === 'existing'
  const isRange = !unsure && quote.status === 'range'
  return {
    stage,
    reviewNeed: isReview ? answers.need.trim() : '',
    reviewLink: isReview ? answers.link.trim() : '',
    unsure,
    users: [...selection.users],
    platforms: [...selection.platforms],
    domain: selection.platforms.includes('web') ? selection.domain : 'none',
    focuses: [...selection.focuses],
    extras: [...selection.extras],
    other: selection.focuses.includes('other') ? selection.other.trim() : '',
    wishes: selection.wishes.map(({ text, focus }) => ({ text, focus })),
    moveData: answers.data.needed === null ? 'none' : answers.data.needed ? 'yes' : 'no',
    dataSources: [...answers.data.sources],
    estimate: unsure || isReview ? 'none' : isRange ? 'range' : 'quote',
    total: quote.total,
    min: isRange ? quote.min : 0,
    max: isRange ? quote.max : 0,
    monthly: quote.monthly,
    weeksMin: isRange ? (quote.weeks?.min ?? 0) : 0,
    weeksMax: isRange ? (quote.weeks?.max ?? 0) : 0,
    style: stage === 'idea' ? (answers.style ?? 'none') : 'none',
    designNotes: isReview ? '' : answers.notes.trim(),
    business: answers.business.trim(),
    neededBy: answers.neededBy,
    name: answers.name.trim(),
    email: answers.email.trim(),
    message: answers.message.trim(),
    language,
  }
}

// ─── Formulario ───

export default function QuoteForm({
  onFinish,
}: {
  /** Avisa si ya se envió, o si se empezó otra cotización. */
  onFinish: (isFinished: boolean) => void
}) {
  const { language, content } = useLanguage()
  const t = content.quote
  const { money } = useFormatters()
  const id = useId()
  const [stepIndex, setStepIndex] = useState(0)
  const [picked, setSelection] = useState(emptySelection)
  const [removed, setRemoved] = useState<Removed | null>(null)
  const [draft, setDraft] = useState<QuoteWish>(emptyWish)
  const [skipped, setSkipped] = useState(false)
  const [answers, setAnswers] = useState<Answers>(emptyAnswers)
  const [errors, setErrors] = useState<Errors>({})
  const [sendError, setSendError] = useState(false)
  const [status, setStatus] = useState<Status>('editing')
  const [trap, setTrap] = useState('')
  const headingRef = useRef<HTMLHeadingElement>(null)
  const hasMoved = useRef(false)

  // Quien ya tiene plataforma no cotiza funciones. Lo que haya elegido antes se guarda por si cambia de
  // opinión, pero no se muestra ni se envía.
  const isReview = answers.stage === 'existing'
  const selection = isReview ? emptySelection : picked

  const steps = stepsFor(answers.stage)
  const step = steps[stepIndex] ?? 'start'
  /** Avanzó con "Todavía no estoy seguro". Si regresa al proyecto, vuelve a ver su rango. */
  const unsure = skipped && !isReview && step !== 'project'
  // Sin rango no se suma nada de sus datos: todo queda por cotizar.
  const quote = getQuote(selection, unsure ? [] : answers.data.sources)
  const done = status === 'sent'
  const isLast = stepIndex === steps.length - 1
  const headingId = `${id}-heading`

  // Al cambiar de paso (no al abrir la página) se vuelve arriba y el foco va al título.
  useEffect(() => {
    if (!hasMoved.current) return
    headingRef.current?.closest('main')?.scrollTo({ top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [stepIndex, done])

  // ─── Cambios ───
  const changeSelection = (change: Change) => {
    setSelection(change.selection)
    setRemoved(change.removed)
    setErrors({})
  }

  const update = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setAnswers((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const goTo = (index: number) => {
    hasMoved.current = true
    setErrors({})
    setRemoved(null)
    setSendError(false)
    setStepIndex(index)
  }

  /** Sale del proyecto. Si dejó una función escrita sin agregar, se agrega. */
  const leaveProject = (isUnsure: boolean) => {
    setSelection(addWish(selection, draft))
    setDraft(emptyWish)
    setSkipped(isUnsure)
    goTo(stepIndex + 1)
  }

  // ─── Envío ───
  const message = buildMessage(selection, quote, unsure, answers, language)
  const send = async () => {
    setSendError(false)
    setStatus('sending')
    try {
      // Si un bot llenó el campo trampa, también se finge el envío.
      if (!trap && !isTest) await saveContactMessage(message)
      hasMoved.current = true
      setStatus('sent')
      onFinish(true)
    } catch {
      setStatus('editing')
      setSendError(true)
    }
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return
    const found = validate(step, selection, answers, t)
    // flushSync: la columna con el error se abre antes de mandarle el foco.
    flushSync(() => setErrors(found))
    const [firstError] = Object.keys(found)
    if (firstError) {
      document.getElementById(`${id}-${firstError}`)?.focus()
      return
    }
    if (isLast) void send()
    else if (step === 'project') leaveProject(false)
    else goTo(stepIndex + 1)
  }

  const restart = () => {
    setSelection(emptySelection)
    setAnswers(emptyAnswers)
    setSkipped(false)
    setStatus('editing')
    onFinish(false)
    goTo(0)
  }

  // ─── Pantalla de gracias ───
  if (done) {
    return (
      <QuoteThanks
        headingRef={headingRef}
        answers={answers}
        selection={selection}
        quote={quote}
        unsure={unsure}
        isTest={isTest}
        onRestart={restart}
      />
    )
  }

  // ─── Pasos ───
  const progress = ((stepIndex + 1) / steps.length) * 100
  const heading = step === 'look' ? t.look.heading[answers.stage === 'design' ? 'design' : 'idea'] : t[step]
  /** Los pasos con pocos campos van angostos, con sus botones cerca. */
  const width = step === 'project' || step === 'summary' ? '' : 'max-w-3xl'

  return (
    <form noValidate onSubmit={onSubmit} className="relative flex flex-1 flex-col">
      <div className={cn(container, 'flex-1 pt-6 pb-10')}>
        <p className="text-xs font-semibold text-muted">{t.stepOf(stepIndex + 1, steps.length)}</p>
        <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-500 motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>

        <fieldset aria-labelledby={headingId} className="mt-6 min-w-0">
          <h3 id={headingId} ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-ink outline-none">
            {heading.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{heading.hint}</p>

          <div className={cn('mt-6', width)}>
            {step === 'start' && (
              <OptionGrid
                type="radio"
                id={`${id}-stage`}
                className=""
                order={stageOrder}
                textOf={(stage) => t.start.options[stage]}
                isChecked={(stage) => answers.stage === stage}
                onToggle={(stage) => update('stage', stage)}
                error={errors.stage}
              />
            )}
            {step === 'review' && (
              <ReviewStep id={id} answers={answers} errors={errors} onChange={update} />
            )}
            {step === 'look' && <LookStep id={id} answers={answers} error={errors.data} onChange={update} />}
            {step === 'project' && (
              <QuoteBuilder
                id={id}
                selection={selection}
                hasMonthly={quote.monthly > 0}
                errors={errors}
                draft={draft}
                onDraft={setDraft}
                onChange={changeSelection}
              />
            )}
            {step === 'business' && (
              <BusinessStep
                id={id}
                answers={answers}
                weeks={unsure ? null : quote.weeks}
                errors={errors}
                onChange={update}
              />
            )}
            {step === 'details' && (
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  id={`${id}-name`}
                  label={t.details.name}
                  value={answers.name}
                  maxLength={limits.name}
                  autoComplete="name"
                  onChange={(value) => update('name', value)}
                  error={errors.name}
                />
                <TextField
                  id={`${id}-email`}
                  label={t.details.email}
                  type="email"
                  value={answers.email}
                  maxLength={limits.email}
                  autoComplete="email"
                  onChange={(value) => update('email', value)}
                  error={errors.email}
                />
                <div className="sm:col-span-2">
                  <TextArea
                    id={`${id}-message`}
                    label={t.details.message}
                    placeholder={t.details.messagePlaceholder}
                    optional={t.optional}
                    value={answers.message}
                    maxLength={limits.message}
                    onChange={(value) => update('message', value)}
                  />
                </div>
              </div>
            )}
            {step === 'summary' && (
              <QuoteSummary
                answers={answers}
                selection={selection}
                quote={quote}
                unsure={unsure}
                onChange={() => goTo(1)}
              />
            )}
          </div>
        </fieldset>

        {/* Campo trampa: invisible para personas; los bots que lo llenan no se guardan. */}
        <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
          <label>
            Website
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={trap}
              onChange={(event) => setTrap(event.target.value)}
            />
          </label>
        </div>

        {sendError && (
          <p role="alert" className="mt-6 rounded-xl bg-chart-down/10 px-4 py-3 text-sm font-medium text-chart-down">
            {t.errors.send}{' '}
            <a href={buildMailto(message, selection, answers, content, money)} className="font-bold underline underline-offset-4">
              {t.sendByMail}
            </a>
          </p>
        )}

        {/* ─── Botones ─── */}
        <div className={cn('mt-8 flex flex-wrap items-center gap-3', width)}>
          {stepIndex > 0 && (
            <Button variant="ghost" onClick={() => goTo(stepIndex - 1)}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              {t.previous}
            </Button>
          )}
          {step === 'project' && (
            <Button variant="secondary" className="ml-auto max-sm:order-last max-sm:w-full" onClick={() => leaveProject(true)}>
              {t.unsure}
            </Button>
          )}
          <button
            type="submit"
            // No es `disabled`: así no pierde el foco. onSubmit ya ignora los clics repetidos.
            aria-disabled={status === 'sending'}
            className={buttonClasses(
              'primary',
              'md',
              cn('aria-disabled:opacity-70', step === 'project' ? 'max-sm:ml-auto' : 'ml-auto'),
            )}
          >
            {status === 'sending' ? (
              <>
                <LoaderCircle aria-hidden="true" className="size-4 motion-safe:animate-spin" />
                {t.sending}
              </>
            ) : isLast ? (
              <>
                <Send aria-hidden="true" className="size-4" />
                {t.submit}
              </>
            ) : (
              <>
                {t.next}
                <ArrowRight aria-hidden="true" className="size-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sale al armar el proyecto. En el resumen sobra: ahí ya está el rango completo. */}
      {!isReview && step !== 'start' && step !== 'summary' && (
        <QuoteTotal
          selection={selection}
          data={answers.data}
          quote={quote}
          unsure={unsure}
          removed={removed}
          onChange={step === 'project' ? undefined : () => goTo(steps.indexOf('project'))}
        />
      )}
    </form>
  )
}
