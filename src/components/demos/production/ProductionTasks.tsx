import { AlertTriangle, ClipboardList, Lock, Plus } from 'lucide-react'
import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton, demoField } from '../demo-shared.ts'
import { taskCarried, taskDue, taskOverdue, taskText } from './production-model.ts'
import type { TaskItem } from './production-model.ts'
import { KeepCodesTogether, Notice } from './production-ui.tsx'

interface ProductionTasksProps {
  tasks: readonly TaskItem[]
  meetingClosed: boolean
  onToggle: (id: string) => void
  onReassign: (id: string, area: number) => void
  onAdd: (text: string, area: number, dueIndex: number) => void
  onCloseMeeting: () => void
}

/** Pendientes con responsable y fecha: los vencidos resaltan y los abiertos pasan a la siguiente junta. */
export function ProductionTasks({ tasks, meetingClosed, onToggle, onReassign, onAdd, onCloseMeeting }: ProductionTasksProps) {
  const t = useContent().demos.apps.production
  const baseId = useId()
  const [areaFilter, setAreaFilter] = useState<number | null>(null)
  const [draft, setDraft] = useState('')
  const [draftArea, setDraftArea] = useState(0)
  const [draftDue, setDraftDue] = useState(0)
  const [notice, setNotice] = useState('')

  // ─── Cuentas y filtro por área ───
  const doneCount = tasks.filter((task) => task.done).length
  const overdueCount = tasks.filter((task) => taskOverdue(t, task)).length
  const openIn = (area: number) => tasks.filter((task) => task.area === area && !task.done).length
  const visible = areaFilter === null ? tasks : tasks.filter((task) => task.area === areaFilter)

  // ─── Agregar un pendiente ───
  const add = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const clean = draft.trim()
    if (clean === '') return
    onAdd(clean, draftArea, draftDue)
    setNotice(t.taskAdded(t.areas[draftArea] ?? ''))
    setDraft('')
  }

  const filterChip = (value: number | null, label: string, count: number) => (
    <button
      key={value ?? 'all'}
      type="button"
      aria-pressed={areaFilter === value}
      onClick={() => setAreaFilter(value)}
      className={cn(
        demoButton.chip,
        'inline-flex items-center gap-1.5',
        areaFilter === value ? demoButton.chipOn : demoButton.chipOff,
      )}
    >
      {label}
      <span
        className={cn(
          'rounded-full px-1.5 text-xs',
          areaFilter === value ? 'bg-white/20 text-white' : 'bg-surface-muted text-ink-soft',
        )}
      >
        {count}
      </span>
    </button>
  )

  return (
    <div>
      {/* ─── Avance y filtros por área ─── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-semibold text-ink">
          <ClipboardList aria-hidden="true" className="size-4 text-accent" />
          {t.tasksTitle}
        </h3>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-soft-ink">
            {t.tasksDone(doneCount, tasks.length)}
          </span>
          {overdueCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-800 dark:text-rose-200">
              <AlertTriangle aria-hidden="true" className="size-3.5" />
              {t.overdueCount(overdueCount)}
            </span>
          )}
          {meetingClosed && (
            <span className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface-muted px-2.5 py-1 text-xs font-semibold text-ink-soft">
              <Lock aria-hidden="true" className="size-3.5" />
              {t.meetingClosedBadge}
            </span>
          )}
        </div>
      </div>

      <fieldset>
        <legend className="sr-only">{t.passTo}</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {filterChip(null, t.filterAll, tasks.filter((task) => !task.done).length)}
          {t.areas.map((area, index) => filterChip(index, area, openIn(index)))}
        </div>
      </fieldset>

      {/* ─── Lista de pendientes ─── */}
      <ul className="mt-3 space-y-2">
        {visible.map((task) => {
          const checkboxId = `${baseId}-${task.id}`
          const overdue = taskOverdue(t, task)
          return (
            <li
              key={task.id}
              className={cn(
                'flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border bg-surface p-3 transition',
                task.done ? 'border-emerald-500/30' : overdue ? 'border-rose-500/40' : 'border-line',
              )}
            >
              <input
                id={checkboxId}
                type="checkbox"
                checked={task.done}
                onChange={() => onToggle(task.id)}
                className="size-4 shrink-0 accent-violet-600 dark:accent-violet-400"
              />
              {/* basis-44: si no cabe junto al responsable, este baja a su propia línea. */}
              <div className="min-w-0 grow basis-44">
                <label
                  htmlFor={checkboxId}
                  className={cn('block text-sm', task.done ? 'text-muted line-through' : 'text-ink')}
                >
                  <KeepCodesTogether text={taskText(t, task)} />
                </label>
                <span className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
                  <span className={overdue ? 'font-semibold text-rose-700 dark:text-rose-300' : 'text-muted'}>
                    {t.dueLabel(taskDue(t, task))}
                  </span>
                  {overdue && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-1.5 py-0.5 font-semibold text-rose-800 dark:text-rose-200">
                      <AlertTriangle aria-hidden="true" className="size-3" />
                      {t.overdueLabel}
                    </span>
                  )}
                  {taskCarried(t, task) && (
                    <span className="rounded-full border border-line px-1.5 py-0.5 font-semibold text-ink-soft">
                      {t.carriedLabel}
                    </span>
                  )}
                </span>
              </div>
              <label className="ml-auto flex items-center gap-2 text-xs font-medium text-muted">
                {t.passTo}
                <select
                  value={task.area}
                  onChange={(event) => {
                    const area = Number(event.target.value)
                    onReassign(task.id, area)
                    setNotice(t.passedTo(t.areas[area] ?? ''))
                  }}
                  className="rounded-lg border border-line bg-surface px-2 py-1 text-xs font-semibold text-ink"
                >
                  {t.areas.map((area, areaIndex) => (
                    <option key={area} value={areaIndex}>
                      {area}
                    </option>
                  ))}
                </select>
              </label>
            </li>
          )
        })}
      </ul>

      {/* ─── Agregar un pendiente ─── */}
      <form onSubmit={add} className="mt-4 grid gap-2 rounded-xl bg-surface-muted p-3 @xl:grid-cols-[minmax(0,1fr)_8.5rem_7rem_auto] @xl:items-end">
        <label className="text-xs font-semibold text-muted">
          {t.newTaskLabel}
          <input
            type="text"
            maxLength={90}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={t.newTaskPlaceholder}
            className={demoField}
          />
        </label>
        <div className="grid grid-cols-2 gap-2 @xl:contents">
          <label className="text-xs font-semibold text-muted">
            {t.newTaskArea}
            <select value={draftArea} onChange={(event) => setDraftArea(Number(event.target.value))} className={demoField}>
              {t.areas.map((area, index) => (
                <option key={area} value={index}>
                  {area}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-muted">
            {t.newTaskDue}
            <select value={draftDue} onChange={(event) => setDraftDue(Number(event.target.value))} className={demoField}>
              {t.dueOptions.map((date, index) => (
                <option key={date} value={index}>
                  {date}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button type="submit" disabled={draft.trim() === ''} className={cn(demoButton.secondary, 'py-2')}>
          <Plus aria-hidden="true" className="size-4" />
          {t.addTask}
        </button>
      </form>

      {/* ─── Cerrar la junta ─── */}
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
        <button
          type="button"
          disabled={meetingClosed}
          onClick={() => {
            onCloseMeeting()
            setNotice(t.meetingClosed(tasks.filter((task) => !task.done).length, t.nextMeetingDate))
          }}
          className={demoButton.primary}
        >
          <Lock aria-hidden="true" className="size-4" />
          {t.closeMeeting}
        </button>
        <div className="min-w-0 flex-1 basis-56">
          <Notice>{notice}</Notice>
        </div>
      </div>
    </div>
  )
}
