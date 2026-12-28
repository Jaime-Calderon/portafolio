import { Clock } from 'lucide-react'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { FieldError, inputClasses, TextField } from '../form-fields.tsx'
import { fitOf, limits, minDate, type Answers, type Weeks } from '../quote-model.ts'

/** Paso del negocio: para quién es, cuánto tarda normalmente y si lo necesita antes. */
export function BusinessStep({
  id,
  answers,
  weeks,
  errors,
  onChange,
}: {
  id: string
  answers: Answers
  /** null si todavía no hay rango: el tiempo se ve en la videollamada. */
  weeks: Weeks | null
  errors: { business?: string; neededBy?: string }
  onChange: (key: 'business' | 'neededBy', value: string) => void
}) {
  const { business: t, time, optional } = useContent().quote
  const dateId = `${id}-neededBy`
  const fit = fitOf(answers.neededBy, weeks)

  return (
    <div className="grid gap-8">
      <TextField
        id={`${id}-business`}
        label={t.label}
        value={answers.business}
        placeholder={t.placeholder}
        maxLength={limits.business}
        onChange={(value) => onChange('business', value)}
        error={errors.business}
      />

      <div className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
        {/* ─── Tiempo normal ─── */}
        <div className="flex gap-4">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
            <Clock aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="font-bold text-ink">{weeks ? time.usual(weeks.min, weeks.max) : time.unknown}</p>
            {weeks && <p className="mt-0.5 text-sm text-muted">{time.from}</p>}
          </div>
        </div>

        {/* ─── Si lo necesita antes ─── */}
        <div className="mt-5 border-t border-line pt-5">
          <label htmlFor={dateId} className="text-sm font-semibold text-ink-soft">
            {weeks ? time.sooner : time.anyDate}
            <span className="font-normal text-muted"> ({optional.toLowerCase()})</span>
          </label>
          <p id={`${dateId}-hint`} className="mt-1 text-sm text-pretty text-muted">
            {time.extra}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3">
            <input
              id={dateId}
              type="date"
              value={answers.neededBy}
              min={minDate()}
              aria-invalid={errors.neededBy ? true : undefined}
              aria-describedby={errors.neededBy ? `${dateId}-error` : `${dateId}-hint`}
              onChange={(event) => onChange('neededBy', event.target.value)}
              onClick={(event) => {
                // Abre el calendario al tocar cualquier parte del campo, no solo el ícono.
                try {
                  event.currentTarget.showPicker()
                } catch {
                  // El navegador no lo permite: queda el ícono del campo.
                }
              }}
              className={cn(inputClasses, 'max-w-60 cursor-pointer')}
            />
            {answers.neededBy && (
              <button
                type="button"
                onClick={() => {
                  onChange('neededBy', '')
                  document.getElementById(dateId)?.focus()
                }}
                className="mt-2 rounded-full px-2 py-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                {time.clear}
              </button>
            )}
          </div>
          <FieldError id={`${dateId}-error`} message={errors.neededBy} />
          <output className="block text-sm font-medium text-pretty text-accent-soft-ink">
            {fit !== 'none' && !errors.neededBy && <span className="mt-3 block">{time.fit[fit]}</span>}
          </output>
        </div>
      </div>
    </div>
  )
}
