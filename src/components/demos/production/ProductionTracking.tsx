import { Check, CheckCircle2, CirclePause, CirclePlay } from 'lucide-react'
import { useState } from 'react'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton, demoField } from '../demo-shared.ts'
import type { BoardStatus, HistoryEvent } from './production-model.ts'
import { Notice, StatusBadge } from './production-ui.tsx'

/** Cuántos renglones de la bitácora se muestran. */
const HISTORY_LIMIT = 6

interface ProductionTrackingProps {
  stages: readonly number[]
  pauses: readonly (number | null)[]
  history: readonly (readonly HistoryEvent[])[]
  statusOf: (index: number) => BoardStatus
  selected: number
  role: number
  onSelect: (index: number) => void
  onRole: (area: number) => void
  onComplete: (index: number) => void
  onPause: (index: number, reason: number) => void
  onResume: (index: number) => void
}

/** Seguimiento de un pedido: sus etapas, quién puede cerrarlas, pausas y bitácora. */
export function ProductionTracking({
  stages,
  pauses,
  history,
  statusOf,
  selected,
  role,
  onSelect,
  onRole,
  onComplete,
  onPause,
  onResume,
}: ProductionTrackingProps) {
  const t = useContent().demos.apps.production
  const [reason, setReason] = useState(0)
  const [notice, setNotice] = useState('')

  // ─── Pedido elegido y en qué etapa va ───
  const order = t.orders[selected] ?? t.orders[0]
  if (!order) return null
  const stage = stages[selected] ?? order.stage
  const pause = pauses[selected] ?? null
  const status = statusOf(selected)
  const currentStage = t.stages[stage]
  const canComplete = currentStage !== undefined && currentStage.area === role && pause === null

  // ─── Acción: terminar la etapa ───
  const complete = () => {
    if (!currentStage) return
    onComplete(selected)
    setNotice(t.stageCompleted(currentStage.name))
  }

  // Bitácora: primero lo hecho en la demo y luego lo que el pedido ya traía.
  const eventText = (event: HistoryEvent) => {
    const area = t.areas[event.area] ?? ''
    if (event.kind === 'completed') return t.historyCompleted(area, t.stages[event.stage]?.name ?? '')
    if (event.kind === 'paused') return t.historyPaused(area, t.pauseReasons[event.reason] ?? '')
    return t.historyResumed(area)
  }
  const demoRows = [...(history[selected] ?? [])]
    .reverse()
    .map((event, index) => ({ key: `demo-${index}`, when: t.now, text: eventText(event), mine: true }))
  const baseRows = []
  if (order.status === 'paused' && order.pauseReason !== undefined) {
    baseRows.push({
      key: 'base-pause',
      when: t.daysAgo(1),
      text: t.historyPaused(t.areas[t.stages[order.stage]?.area ?? 0] ?? '', t.pauseReasons[order.pauseReason] ?? ''),
      mine: false,
    })
  }
  for (let done = order.stage - 1; done >= 0; done -= 1) {
    const item = t.stages[done]
    if (!item) continue
    baseRows.push({
      key: `base-${done}`,
      when: t.daysAgo((order.stage - done) * 2),
      text: t.historyCompleted(t.areas[item.area] ?? '', item.name),
      mine: false,
    })
  }
  const historyRows = [...demoRows, ...baseRows].slice(0, HISTORY_LIMIT)

  return (
    <div className="grid gap-6 @2xl:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="min-w-0">
        {/* ─── Pedido y su estado ─── */}
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold text-accent">{order.code}</p>
            <h3 className="mt-1 text-lg font-bold text-ink">{order.product}</h3>
            <p className="text-sm text-muted">
              {order.client} · {t.dueOn(order.due)}
            </p>
          </div>
          <StatusBadge status={status} label={t.statuses[status]} />
        </div>
        {/* ─── Etapas, de la primera a la última ─── */}
        <ol className="mt-5 space-y-1">
          {t.stages.map((item, index) => {
            const state = index < stage ? 'done' : index === stage ? (pause === null ? 'current' : 'paused') : 'pending'
            return (
              <li
                key={item.name}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-2 py-1.5',
                  state === 'current' && 'bg-accent-soft',
                  state === 'paused' && 'bg-surface-muted',
                )}
              >
                <span
                  className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold',
                    state === 'done' && 'bg-emerald-500 text-white',
                    state === 'current' && 'bg-brand text-white ring-4 ring-accent/20',
                    state === 'paused' && 'border-2 border-slate-400 text-ink-soft',
                    state === 'pending' && 'border-2 border-line-strong text-muted',
                  )}
                >
                  {state === 'done' ? (
                    <Check aria-hidden="true" className="size-4" />
                  ) : state === 'paused' ? (
                    <CirclePause aria-hidden="true" className="size-4" />
                  ) : (
                    index + 1
                  )}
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
                    (state === 'pending' || state === 'paused') && 'text-muted',
                  )}
                >
                  {state === 'done'
                    ? t.stageDone
                    : state === 'current'
                      ? t.stageCurrent
                      : state === 'paused'
                        ? t.statuses.paused
                        : t.stagePending}
                </span>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="min-w-0 space-y-5 @2xl:self-start">
        {/* ─── Elegir pedido y área, y avanzar o pausar ─── */}
        <div className="space-y-4 rounded-xl bg-surface-muted p-4">
          <label className="block text-xs font-semibold text-muted">
            {t.orderLabel}
            <select
              value={selected}
              onChange={(event) => {
                onSelect(Number(event.target.value))
                setNotice('')
              }}
              className={demoField}
            >
              {t.orders.map((item, index) => (
                <option key={item.code} value={index}>
                  {item.code} · {item.product}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold text-muted">
            {t.viewAs}
            <select value={role} onChange={(event) => onRole(Number(event.target.value))} className={demoField}>
              {t.areas.map((area, index) => (
                <option key={area} value={index}>
                  {area}
                </option>
              ))}
            </select>
          </label>

          {currentStage ? (
            <>
              <div>
                <p className="text-xs font-semibold text-muted">{t.currentStage}</p>
                <p className="mt-0.5 font-semibold text-ink">{currentStage.name}</p>
                <button
                  type="button"
                  disabled={!canComplete}
                  onClick={complete}
                  className={cn(demoButton.primary, 'mt-3 w-full')}
                >
                  <Check aria-hidden="true" className="size-4" />
                  {t.completeStage}
                </button>
                {!canComplete && (
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {pause !== null ? t.pausedHint : t.notYourTurn(t.areas[currentStage.area] ?? '')}
                  </p>
                )}
              </div>
              <div className="border-t border-line pt-4">
                {pause === null ? (
                  <>
                    <label className="block text-xs font-semibold text-muted">
                      {t.pauseReasonLabel}
                      <select
                        value={reason}
                        onChange={(event) => setReason(Number(event.target.value))}
                        className={demoField}
                      >
                        {t.pauseReasons.map((item, index) => (
                          <option key={item} value={index}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        onPause(selected, reason)
                        setNotice(t.pausedNotice(t.pauseReasons[reason] ?? ''))
                      }}
                      className={cn(demoButton.secondary, 'mt-2 w-full py-2')}
                    >
                      <CirclePause aria-hidden="true" className="size-4" />
                      {t.pause}
                    </button>
                  </>
                ) : (
                  <>
                    <p className="flex items-start gap-2 rounded-lg border border-line-strong bg-surface p-3 text-sm text-ink-soft">
                      <CirclePause aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                      {t.pausedNotice(t.pauseReasons[pause] ?? '')}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onResume(selected)
                        setNotice(t.resumedNotice)
                      }}
                      className={cn(demoButton.secondary, 'mt-2 w-full py-2')}
                    >
                      <CirclePlay aria-hidden="true" className="size-4" />
                      {t.resume}
                    </button>
                  </>
                )}
              </div>
            </>
          ) : (
            <p className="flex items-start gap-2 rounded-lg bg-emerald-500/15 p-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {t.deliveredDetail}
            </p>
          )}
          <Notice>{notice}</Notice>
        </div>

        {/* ─── Historial del pedido ─── */}
        {historyRows.length > 0 && (
        <section>
          <h4 className="font-semibold text-ink">{t.historyTitle}</h4>
          <ol className="mt-3 space-y-2.5 border-l-2 border-line pl-4">
            {historyRows.map((row) => (
              <li key={row.key} className="relative text-sm">
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-1.5 -left-[1.3rem] size-2 rounded-full ring-4 ring-surface',
                    row.mine ? 'bg-accent' : 'bg-line-strong',
                  )}
                />
                <span className="block text-xs font-semibold text-muted">{row.when}</span>
                <span className="text-ink-soft">{row.text}</span>
              </li>
            ))}
          </ol>
        </section>
        )}
      </div>
    </div>
  )
}
