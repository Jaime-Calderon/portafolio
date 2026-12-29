import { ArrowLeft, ArrowRight, LoaderCircle, Send } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { pageContainer } from '../../components/layout/page-styles.ts'
import { buttonClasses } from '../../components/ui/button-styles.ts'
import { Button } from '../../components/ui/Button.tsx'
import type { QuoteWish } from '../../content/index.ts'
import { useFormatters } from '../../hooks/useFormatters.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { isFirebaseConfigured, saveContactMessage } from '../../lib/firebase.ts'
import { OptionGrid } from './form-fields.tsx'
import { buildMessage, validate, type Errors } from './quote-message.ts'
import {
  addWish,
  emptyAnswers,
  emptySelection,
  emptyWish,
  getQuote,
  stageOrder,
  stepsFor,
  type Answers,
  type Change,
  type Removed,
} from './quote-model.ts'
import { buildMailto } from './quote-text.ts'
import { QuoteThanks } from './QuoteThanks.tsx'
import { QuoteTotal } from './QuoteTotal.tsx'
import { BusinessStep } from './steps/BusinessStep.tsx'
import { DetailsStep } from './steps/DetailsStep.tsx'
import { LookStep } from './steps/LookStep.tsx'
import { ProjectStep } from './steps/ProjectStep.tsx'
import { ReviewStep } from './steps/ReviewStep.tsx'
import { SummaryStep } from './steps/SummaryStep.tsx'

/**
 * Formulario de "Cotizar". Primero pregunta qué quiere hacer: si es algo nuevo, arma el proyecto y ve
 * su rango; si ya tiene plataforma, cuenta qué necesita. Los dos caminos terminan en el resumen.
 * Guarda el mensaje en Firestore y da las gracias. Si no se pudo guardar, avisa y ofrece mandarlo por correo.
 */

type Status = 'editing' | 'sending' | 'sent'

/** En `npm run dev` sin Firebase se finge el envío, para poder ver la pantalla de gracias. */
const isTest = import.meta.env.DEV && !isFirebaseConfigured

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
    // La pregunta de sus datos tiene dos avisos: falta elegir y falta escribir.
    setErrors((prev) => ({ ...prev, [key]: undefined, ...(key === 'data' && { dataOther: undefined }) }))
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
      <div className={cn(pageContainer, 'flex-1 pt-6 pb-10')}>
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
            {step === 'look' && <LookStep id={id} answers={answers} errors={errors} onChange={update} />}
            {step === 'project' && (
              <ProjectStep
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
            {step === 'details' && <DetailsStep id={id} answers={answers} errors={errors} onChange={update} />}
            {step === 'summary' && (
              <SummaryStep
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
            <a href={buildMailto(message, quote, selection, answers, content, money)} className="font-bold underline underline-offset-4">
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
