import { CalendarDays, Check, Copy, FileText, Minus, Plus, UserRoundCheck, UserRoundX, UsersRound } from 'lucide-react'
import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton, demoField } from '../demo-shared.ts'
import { taskDue, taskText } from './production-model.ts'
import type { TaskItem } from './production-model.ts'
import { KeepCodesTogether } from './production-ui.tsx'

interface ProductionMeetingProps {
  absent: readonly number[]
  covered: readonly boolean[]
  /** Acuerdos escritos en la demo (se suman a los del contenido). */
  agreements: readonly string[]
  tasks: readonly TaskItem[]
  onToggleAbsent: (area: number) => void
  onToggleCovered: (index: number) => void
  onAddAgreement: (text: string) => void
}

/** Junta semanal: asistencia, orden del día y acuerdos; la minuta se arma sola con todo eso. */
export function ProductionMeeting({
  absent,
  covered,
  agreements,
  tasks,
  onToggleAbsent,
  onToggleCovered,
  onAddAgreement,
}: ProductionMeetingProps) {
  const t = useContent().demos.apps.production
  const baseId = useId()
  const [draft, setDraft] = useState('')
  const [showMinute, setShowMinute] = useState(false)
  const [copied, setCopied] = useState(false)

  // ─── Asistencia, acuerdos y pendientes ───
  const presentAreas = t.areas.filter((_, index) => !absent.includes(index))
  const absentAreas = t.areas.filter((_, index) => absent.includes(index))
  const allAgreements = [...t.agreements, ...agreements]
  const taskLines = tasks.map((task) =>
    t.minuteTaskLine(taskText(t, task), t.areas[task.area] ?? '', taskDue(t, task), task.done),
  )

  // ─── Acciones ───
  const addAgreement = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const clean = draft.trim()
    if (clean === '') return
    onAddAgreement(clean)
    setDraft('')
  }

  // ─── Texto de la minuta (lo que se copia) ───
  const minuteText = [
    t.minuteTitle(t.meetingDate),
    '',
    `${t.minuteAttendees}: ${presentAreas.join(', ') || '—'}`,
    `${t.minuteAbsent}: ${absentAreas.join(', ') || '—'}`,
    '',
    `${t.minuteAgenda}:`,
    ...t.agenda.map((item, index) => `- ${item} (${covered[index] ? t.covered : t.notCovered})`),
    '',
    `${t.minuteAgreements}:`,
    ...allAgreements.map((item, index) => `${index + 1}. ${item}`),
    '',
    `${t.minuteTasks}:`,
    ...taskLines,
  ].join('\n')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(minuteText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Sin permiso para copiar (p. ej. fuera de https): la minuta sigue a la vista.
    }
  }

  return (
    <div className="space-y-6">
      {/* ─── Título y asistencia ─── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 font-semibold text-ink">
            <UsersRound aria-hidden="true" className="size-4 text-accent" />
            {t.meetingTitle}
          </h3>
          <p className="mt-0.5 text-sm text-muted">{t.meetingDate}</p>
        </div>
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-soft-ink">
          {t.attendance(presentAreas.length, t.areas.length)}
        </span>
      </div>

      <div className="grid gap-6 @2xl:grid-cols-2">
        <div className="min-w-0 space-y-6">
          {/* ─── Quiénes asisten ─── */}
          <section>
            <h4 className="text-sm font-semibold text-ink">{t.attendeesTitle}</h4>
            <ul className="mt-2 grid grid-cols-1 gap-2 @sm:grid-cols-2">
              {t.areas.map((area, index) => {
                const present = !absent.includes(index)
                return (
                  <li key={area}>
                    <button
                      type="button"
                      aria-pressed={present}
                      onClick={() => onToggleAbsent(index)}
                      className={cn(
                        'flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm transition',
                        present
                          ? 'border-emerald-500/40 bg-emerald-500/10'
                          : 'border-dashed border-line-strong bg-surface',
                      )}
                    >
                      <span className={cn('font-semibold', present ? 'text-ink' : 'text-muted')}>{area}</span>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 text-xs font-semibold',
                          present ? 'text-emerald-700 dark:text-emerald-300' : 'text-muted',
                        )}
                      >
                        {present ? (
                          <UserRoundCheck aria-hidden="true" className="size-3.5" />
                        ) : (
                          <UserRoundX aria-hidden="true" className="size-3.5" />
                        )}
                        {present ? t.present : t.absent}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>

          {/* ─── Orden del día ─── */}
          <section>
            <h4 className="text-sm font-semibold text-ink">{t.agendaTitle}</h4>
            <ol className="mt-2 space-y-1.5">
              {t.agenda.map((item, index) => {
                const checkboxId = `${baseId}-tema-${index}`
                return (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <input
                      id={checkboxId}
                      type="checkbox"
                      checked={covered[index] ?? false}
                      onChange={() => onToggleCovered(index)}
                      className="mt-0.5 size-4 shrink-0 accent-violet-600 dark:accent-violet-400"
                    />
                    <label htmlFor={checkboxId} className={covered[index] ? 'text-ink' : 'text-ink-soft'}>
                      {index + 1}. <KeepCodesTogether text={item} />
                    </label>
                  </li>
                )
              })}
            </ol>
          </section>
        </div>

        <div className="min-w-0 space-y-4">
          {/* ─── Acuerdos ─── */}
          <section>
            <h4 className="text-sm font-semibold text-ink">{t.agreementsTitle}</h4>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-ink-soft marker:text-muted">
              {allAgreements.map((item, index) => (
                <li key={`${item}-${index}`}>
                  <KeepCodesTogether text={item} />
                </li>
              ))}
            </ol>
            <form onSubmit={addAgreement} className="mt-3 flex flex-wrap items-end gap-2">
              <label className="min-w-0 grow basis-48 text-xs font-semibold text-muted">
                {t.agreementLabel}
                <input
                  type="text"
                  maxLength={90}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder={t.agreementPlaceholder}
                  className={demoField}
                />
              </label>
              <button type="submit" disabled={draft.trim() === ''} className={cn(demoButton.secondary, 'py-2')}>
                <Plus aria-hidden="true" className="size-4" />
                {t.addAgreement}
              </button>
            </form>
          </section>
          {/* ─── Generar la minuta ─── */}
          <button type="button" onClick={() => setShowMinute(true)} className={cn(demoButton.primary, 'w-full')}>
            <FileText aria-hidden="true" className="size-4" />
            {t.generateMinute}
          </button>
        </div>
      </div>

      {/* ─── Minuta generada ─── */}
      {showMinute && (
        <article className="rounded-xl border border-accent/40 bg-surface p-4 shadow-md shadow-violet-600/10 motion-safe:animate-fade-up sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h4 className="font-semibold text-ink">{t.minuteTitle(t.meetingDate)}</h4>
            <button type="button" onClick={copy} className={cn(demoButton.secondary, 'px-3 py-1.5 text-xs')}>
              {copied ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
              {copied ? t.copied : t.copyMinute}
            </button>
          </div>
          <dl className="mt-3 grid gap-3 text-sm @xl:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold text-muted">{t.minuteAttendees}</dt>
              <dd className="text-ink">{presentAreas.join(', ') || '—'}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">{t.minuteAbsent}</dt>
              <dd className="text-ink">{absentAreas.join(', ') || '—'}</dd>
            </div>
          </dl>
          <h5 className="mt-4 text-xs font-semibold text-muted">{t.minuteAgenda}</h5>
          <ul className="mt-1 space-y-1 text-sm">
            {t.agenda.map((item, index) => (
              <li key={item} className="flex items-start gap-2">
                {covered[index] ? (
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Minus aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted" />
                )}
                <span className="text-ink-soft">
                  {item} <span className="text-xs text-muted">({covered[index] ? t.covered : t.notCovered})</span>
                </span>
              </li>
            ))}
          </ul>
          <h5 className="mt-4 text-xs font-semibold text-muted">{t.minuteAgreements}</h5>
          <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-ink-soft marker:text-muted">
            {allAgreements.map((item, index) => (
              <li key={`${item}-${index}`}>
                <KeepCodesTogether text={item} />
              </li>
            ))}
          </ol>
          <h5 className="mt-4 text-xs font-semibold text-muted">{t.minuteTasks}</h5>
          <ul className="mt-1 space-y-1 font-mono text-xs leading-relaxed text-ink-soft">
            {taskLines.map((line, index) => (
              <li key={`${tasks[index]?.id ?? index}`}>
                <KeepCodesTogether text={line} />
              </li>
            ))}
          </ul>
        </article>
      )}

      {/* ─── Juntas anteriores ─── */}
      <section>
        <h4 className="text-sm font-semibold text-ink">{t.previousMeetingsTitle}</h4>
        <ul className="mt-2 grid gap-2 @xl:grid-cols-2">
          {t.previousMeetings.map((meeting) => (
            <li key={meeting.date} className="flex items-start gap-3 rounded-xl border border-line p-3 text-sm">
              <CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>
                <span className="block font-semibold text-ink">{meeting.date}</span>
                <span className="block text-muted">{meeting.summary}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
