import { useState, type FormEvent } from 'react'
import type { CashMovementType } from '../../../content/index.ts'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton, demoField } from '../demo-shared.ts'
import type { CashMovement, SignedMovement } from './pos-model.ts'

/** Entradas y salidas de efectivo del turno, con el formulario para agregar otra. */
export function PosMovements({
  movements,
  closed,
  onAdd,
}: {
  movements: readonly SignedMovement[]
  /** Con el turno cerrado ya no se agregan. */
  closed: boolean
  onAdd: (movement: CashMovement) => void
}) {
  const t = useContent().demos.apps.pos
  const { money } = useFormatters()
  const [movementType, setMovementType] = useState<CashMovementType>('out')
  const [amount, setAmount] = useState('')
  const [concept, setConcept] = useState('')

  const amountValue = Number(amount)
  const canAddMovement = amountValue > 0 && concept.trim() !== ''
  const addMovement = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canAddMovement) return
    onAdd({ type: movementType, amount: Math.round(amountValue), concept: concept.trim() })
    setAmount('')
    setConcept('')
  }

  return (
    <section>
      <h4 className="font-semibold text-ink">{t.movementsTitle}</h4>
      <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
        {movements.map((item, index) => (
          <li key={`${item.concept}-${index}`} className="flex items-center gap-3 px-3 py-2 text-sm">
            <span className="min-w-0 flex-1">
              <span className="block text-ink">{item.concept}</span>
              <span className="block text-xs text-muted">
                {t.movementTypes[item.type]} · {item.by}
              </span>
            </span>
            <span className="font-semibold text-ink tabular-nums">
              {item.type === 'in' ? '+' : '−'}
              {money(item.amount)}
            </span>
          </li>
        ))}
      </ul>
      {!closed && (
        <form onSubmit={addMovement} className="mt-3 space-y-2 rounded-xl bg-surface-muted p-3">
          <fieldset>
            <legend className="sr-only">{t.movementsTitle}</legend>
            <div className="flex flex-wrap gap-2">
              {(['out', 'in'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={movementType === type}
                  onClick={() => setMovementType(type)}
                  className={cn(demoButton.chip, movementType === type ? demoButton.chipOn : demoButton.chipOff)}
                >
                  {t.movementTypes[type]}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
            <label className="text-xs font-semibold text-muted">
              {t.amountLabel}
              <input
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="$"
                className={demoField}
              />
            </label>
            <label className="text-xs font-semibold text-muted">
              {t.conceptLabel}
              <input
                type="text"
                maxLength={60}
                value={concept}
                onChange={(event) => setConcept(event.target.value)}
                placeholder={t.conceptPlaceholder}
                className={demoField}
              />
            </label>
          </div>
          <button type="submit" disabled={!canAddMovement} className={cn(demoButton.secondary, 'w-full py-2')}>
            {t.addMovement}
          </button>
        </form>
      )}
    </section>
  )
}
