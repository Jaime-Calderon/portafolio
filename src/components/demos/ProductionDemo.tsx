import { AlertTriangle, Check, CheckCircle2, ClipboardList, RotateCcw, UsersRound } from 'lucide-react'
import { useId, useState } from 'react'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { demoButton, useFormatters } from './demo-shared.ts'
import type { DemoScreenProps } from './demo-shared.ts'

const selectClass =
  'mt-1 block w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink'

/** Muestra el texto sin partir códigos como PED-1043 en el guion al saltar de línea. */
function KeepCodesTogether({ text }: { text: string }) {
  return text.split(/([A-Z]{2,}-\d+)/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={part} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

/** Demo del sistema de seguimiento de producción: pedidos, etapas, almacén y juntas. */
export function ProductionDemo({ step, goTo }: DemoScreenProps) {
  const t = useContent().demos.apps.production
  const { number } = useFormatters()
  const baseId = useId()
  const [stages, setStages] = useState(() => t.orders.map((order) => order.stage))
  const [selected, setSelected] = useState(1)
  const [role, setRole] = useState(2)
  const [notice, setNotice] = useState('')
  const [stock, setStock] = useState(() => t.materials.map((material) => material.stock))
  const [done, setDone] = useState(() => t.tasks.map(() => false))
  const [owners, setOwners] = useState(() => t.tasks.map((task) => task.area))
  const [taskNotice, setTaskNotice] = useState('')

  if (step === 1) {
    const order = t.orders[selected] ?? t.orders[0]
    const stage = stages[selected] ?? 0
    const currentStage = t.stages[stage]
    const canComplete = currentStage !== undefined && currentStage.area === role
    const complete = () => {
      if (!currentStage) return
      setStages((list) => list.map((value, index) => (index === selected ? value + 1 : value)))
      setNotice(t.stageCompleted(currentStage.name))
    }

    return (
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_15rem]">
        <div>
          <p className="font-mono text-xs font-semibold text-accent">{order?.code}</p>
          <h3 className="mt-1 text-lg font-bold text-ink">{order?.product}</h3>
          <p className="text-sm text-muted">{order?.client}</p>
          <ol className="mt-5 space-y-1">
            {t.stages.map((item, index) => {
              const state = index < stage ? 'done' : index === stage ? 'current' : 'pending'
              return (
                <li
                  key={item.name}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-2 py-1.5',
                    state === 'current' && 'bg-accent-soft',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold',
                      state === 'done' && 'bg-emerald-500 text-white',
                      state === 'current' && 'bg-brand text-white ring-4 ring-accent/20',
                      state === 'pending' && 'border-2 border-line-strong text-muted',
                    )}
                  >
                    {state === 'done' ? <Check aria-hidden="true" className="size-4" /> : index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink">{item.name}</span>
                    <span className="block text-xs text-muted">{t.areas[item.area]}</span>
                  </span>
                  <span
                    className={cn(
                      'text-xs font-medium',
                      state === 'done' && 'text-emerald-700 dark:text-emerald-300',
                      state === 'current' && 'text-accent',
                      state === 'pending' && 'text-muted',
                    )}
                  >
                    {state === 'done' ? t.stageDone : state === 'current' ? t.stageCurrent : t.stagePending}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="space-y-4 rounded-xl bg-surface-muted p-4 md:self-start">
          <label className="block text-xs font-semibold text-muted">
            {t.orderLabel}
            <select
              value={selected}
              onChange={(event) => {
                setSelected(Number(event.target.value))
                setNotice('')
              }}
              className={selectClass}
            >
              {t.orders.map((item, index) => (
                <option key={item.code} value={index}>
                  {item.code}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold text-muted">
            {t.viewAs}
            <select
              value={role}
              onChange={(event) => setRole(Number(event.target.value))}
              className={selectClass}
            >
              {t.areas.map((area, index) => (
                <option key={area} value={index}>
                  {area}
                </option>
              ))}
            </select>
          </label>
          {currentStage ? (
            <div>
              <p className="text-xs font-semibold text-muted">{t.currentStage}</p>
              <p className="mt-0.5 font-semibold text-ink">{currentStage.name}</p>
              <button
                type="button"
                disabled={!canComplete}
                onClick={complete}
                className={cn(demoButton.primary, 'mt-3 w-full')}
              >
                {t.completeStage}
              </button>
              {!canComplete && (
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {t.notYourTurn(t.areas[currentStage.area] ?? '')}
                </p>
              )}
            </div>
          ) : (
            <p className="flex items-start gap-2 rounded-lg bg-emerald-500/15 p-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {t.deliveredDetail}
            </p>
          )}
          <output className="block min-h-5 text-sm font-medium text-accent">{notice}</output>
        </div>
      </div>
    )
  }

  if (step === 2) {
    const lowCount = t.materials.filter((material, index) => (stock[index] ?? 0) < material.min).length

    return (
      <div>
        <p
          className={cn(
            'flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold',
            lowCount > 0
              ? 'bg-amber-500/15 text-amber-800 dark:text-amber-200'
              : 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200',
          )}
        >
          {lowCount > 0 ? (
            <AlertTriangle aria-hidden="true" className="size-4 shrink-0" />
          ) : (
            <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
          )}
          {lowCount > 0 ? t.warehouseAlert(lowCount) : t.warehouseOk}
        </p>
        <ul className="mt-2 divide-y divide-line">
          {t.materials.map((material, index) => {
            const value = stock[index] ?? 0
            const low = value < material.min
            // La barra llega al 100 % con tres veces el mínimo; la marca vertical es el mínimo.
            const width = Math.min(100, (value / (material.min * 3)) * 100)
            return (
              <li
                key={material.name}
                className="grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6"
              >
                <div className="min-w-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-ink">{material.name}</span>
                    <span className="text-sm text-ink-soft tabular-nums">
                      <strong className="text-ink">{number(value)}</strong> {material.unit}
                    </span>
                  </div>
                  <div className="relative mt-2 h-2 rounded-full bg-surface-muted">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all duration-500',
                        low ? 'bg-amber-500' : 'bg-brand',
                      )}
                      style={{ width: `${width}%` }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 left-1/3 h-4 w-0.5 -translate-y-1/2 rounded bg-ink/40"
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between gap-3 text-xs">
                    <span className="text-muted">{t.minimum(`${number(material.min)} ${material.unit}`)}</span>
                    <span
                      className={
                        low
                          ? 'font-semibold text-amber-700 dark:text-amber-300'
                          : 'text-emerald-700 dark:text-emerald-300'
                      }
                    >
                      {low ? t.belowMin : t.enough}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={value === 0}
                  onClick={() =>
                    setStock((list) =>
                      list.map((amount, position) =>
                        position === index ? Math.max(0, amount - material.use) : amount,
                      ),
                    )
                  }
                  className={cn(demoButton.secondary, 'py-2 sm:w-40')}
                >
                  {t.consume(`${number(material.use)} ${material.unit}`)}
                </button>
              </li>
            )
          })}
        </ul>
        <button
          type="button"
          onClick={() => setStock(t.materials.map((material) => material.stock))}
          className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          {t.resetStock}
        </button>
      </div>
    )
  }

  if (step === 3) {
    const doneCount = done.filter(Boolean).length

    return (
      <div className="grid gap-6 md:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="rounded-xl bg-surface-muted p-4 md:self-start">
          <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-muted uppercase">
            <UsersRound aria-hidden="true" className="size-4 shrink-0" />
            {t.meetingTitle}
          </p>
          <h3 className="mt-4 text-sm font-semibold text-ink">{t.agendaTitle}</h3>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-ink-soft marker:text-muted">
            {t.agenda.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-semibold text-ink">
              <ClipboardList aria-hidden="true" className="size-4 text-accent" />
              {t.tasksTitle}
            </h3>
            <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-soft-ink">
              {t.tasksDone(doneCount, t.tasks.length)}
            </span>
          </div>
          <ul className="mt-3 space-y-2">
            {t.tasks.map((task, index) => {
              const checkboxId = `${baseId}-pendiente-${index}`
              const isDone = done[index] ?? false
              return (
                <li
                  key={task.text}
                  className={cn(
                    'flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border bg-surface p-3 transition',
                    isDone ? 'border-emerald-500/30' : 'border-line',
                  )}
                >
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={isDone}
                    onChange={() =>
                      setDone((list) => list.map((value, position) => (position === index ? !value : value)))
                    }
                    className="size-4 shrink-0 accent-violet-600 dark:accent-violet-400"
                  />
                  <label
                    htmlFor={checkboxId}
                    // basis-44: si no cabe junto al responsable, este baja a su propia línea.
                    className={cn('min-w-0 grow basis-44 text-sm', isDone ? 'text-muted line-through' : 'text-ink')}
                  >
                    <KeepCodesTogether text={task.text} />
                  </label>
                  <label className="ml-auto flex items-center gap-2 text-xs font-medium text-muted">
                    {t.passTo}
                    <select
                      value={owners[index]}
                      onChange={(event) => {
                        const area = Number(event.target.value)
                        setOwners((list) => list.map((value, position) => (position === index ? area : value)))
                        setTaskNotice(t.passedTo(t.areas[area] ?? ''))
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
          <output className="mt-3 block min-h-5 text-sm font-medium text-accent">{taskNotice}</output>
        </div>
      </div>
    )
  }

  const lastColumn = t.columns.length - 1

  return (
    <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
      {t.columns.map((column, columnIndex) => {
        const items = t.orders
          .map((order, index) => ({ order, index, stage: stages[index] ?? 0 }))
          .filter(
            ({ stage }) =>
              column.stages.includes(stage) || (columnIndex === lastColumn && stage >= t.stages.length),
          )
        return (
          <div key={column.name} className="w-60 shrink-0 rounded-xl bg-surface-muted p-3 md:w-auto">
            <h3 className="flex items-center justify-between gap-2 text-xs font-bold tracking-wide text-muted uppercase">
              {column.name}
              <span className="rounded-full bg-surface px-2 py-0.5 text-ink">{items.length}</span>
            </h3>
            <ul className="mt-3 space-y-2">
              {items.map(({ order, index, stage }) => (
                <li key={order.code}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(index)
                      setNotice('')
                      goTo(1)
                    }}
                    className={cn(
                      'w-full rounded-lg border bg-surface p-3 text-left shadow-sm transition hover:border-accent/50 hover:shadow-md',
                      index === selected ? 'border-accent/60' : 'border-line',
                    )}
                  >
                    <span className="font-mono text-xs font-semibold text-accent">{order.code}</span>
                    <span className="mt-1 block text-sm font-semibold text-ink">{order.product}</span>
                    <span className="block text-xs text-muted">{order.client}</span>
                    <span className="mt-2 inline-block rounded-full bg-accent-soft px-2 py-0.5 text-[0.7rem] font-semibold text-accent-soft-ink">
                      {t.stages[stage]?.name ?? t.delivered}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
