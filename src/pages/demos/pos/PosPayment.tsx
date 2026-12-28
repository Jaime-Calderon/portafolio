import { Banknote, Check, CreditCard, Landmark, Lock, ReceiptText, Wallet } from 'lucide-react'
import type { PosPaymentMethod } from '../../../content/index.ts'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import { TIP_OPTIONS, paymentMethods, type OrderLine } from './pos-model.ts'

const methodIcons = { cash: Banknote, card: CreditCard, transfer: Landmark } as const

interface PosPaymentProps {
  table: number
  lines: readonly OrderLine[]
  subtotal: number
  tip: number
  tipAmount: number
  total: number
  method: PosPaymentMethod
  /** Billetes que se ofrecen como "recibido" y el elegido (null = exacto). */
  billOptions: readonly number[]
  bill: number | null
  paid: boolean
  /** Con el turno cerrado no se puede cobrar hasta reabrirlo. */
  closed: boolean
  onTip: (percent: number) => void
  onMethod: (method: PosPaymentMethod) => void
  onReceived: (bill: number | null) => void
  onPay: () => void
  onReopen: () => void
  onNewCheck: () => void
  goTo: (step: number) => void
}

/** Paso 3 del punto de venta: propina, forma de pago, cambio en efectivo y cobro. */
export function PosPayment({
  table,
  lines,
  subtotal,
  tip,
  tipAmount,
  total,
  method,
  billOptions,
  bill,
  paid,
  closed,
  onTip,
  onMethod,
  onReceived,
  onPay,
  onReopen,
  onNewCheck,
  goTo,
}: PosPaymentProps) {
  const t = useContent().demos.apps.pos
  const { money } = useFormatters()

  // ─── Ya cobrada: confirmación y atajo al corte de caja ───
  if (paid) {
    return (
      <div className="mx-auto max-w-sm py-8 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 motion-safe:animate-fade-up dark:text-emerald-300">
          <Check aria-hidden="true" className="size-8" />
        </span>
        <h3 className="mt-4 text-xl font-bold text-ink">{t.paidTitle}</h3>
        <p className="mt-1 text-muted">{t.paidDetail(money(total), t.methods[method])}</p>
        {method === 'cash' && bill !== null && <p className="mt-1 font-semibold text-ink">{t.changeDue(money(bill - total))}</p>}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => goTo(3)} className={demoButton.primary}>
            <Wallet aria-hidden="true" className="size-4" />
            {t.viewShiftCut}
          </button>
          <button type="button" onClick={onNewCheck} className={demoButton.secondary}>
            {t.newCheck}
          </button>
        </div>
      </div>
    )
  }

  // ─── Cuenta vacía: regresar a tomar la orden ───
  if (lines.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted">{t.emptyCheck}</p>
        <button type="button" onClick={() => goTo(0)} className={cn(demoButton.secondary, 'mt-4')}>
          {t.goToOrder}
        </button>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* ─── Resumen de la cuenta ─── */}
      <div className="rounded-xl border border-line bg-surface-muted p-4">
        <h3 className="flex items-center gap-2 font-semibold text-ink">
          <ReceiptText aria-hidden="true" className="size-4 text-accent" />
          {t.checkTitle} · {t.tableName(table)}
        </h3>
        <ul className="mt-3 space-y-1.5 text-sm">
          {lines.map((line) => (
            <li key={line.id} className="flex justify-between gap-3">
              <span className="text-ink-soft">{t.lineItem(line.quantity, line.name)}</span>
              <span className="text-ink tabular-nums">{money(line.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">{t.subtotal}</dt>
            <dd className="text-ink tabular-nums">{money(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">
              {t.tip} ({tip}%)
            </dt>
            <dd className="text-ink tabular-nums">{money(tipAmount)}</dd>
          </div>
          <div className="flex justify-between text-base font-bold">
            <dt className="text-ink">{t.total}</dt>
            <dd className="text-ink tabular-nums">{money(total)}</dd>
          </div>
        </dl>
      </div>

      {/* ─── Forma de pago, propina, cambio y botón de cobrar ─── */}
      <div className="space-y-5">
        <fieldset>
          <legend className="text-sm font-semibold text-ink">{t.paymentMethod}</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {paymentMethods.map((option) => {
              const Icon = methodIcons[option]
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={method === option}
                  onClick={() => onMethod(option)}
                  className={cn(
                    'flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-center text-xs font-semibold transition @sm:text-sm',
                    method === option
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-line bg-surface text-ink-soft hover:border-accent/50',
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {t.methods[option]}
                </button>
              )
            })}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold text-ink">{t.tip}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {TIP_OPTIONS.map((percent) => (
              <button
                key={percent}
                type="button"
                aria-pressed={tip === percent}
                onClick={() => onTip(percent)}
                className={cn(demoButton.chip, tip === percent ? demoButton.chipOn : demoButton.chipOff)}
              >
                {t.tipOption(percent)}
              </button>
            ))}
          </div>
        </fieldset>
        {method === 'cash' && (
          <fieldset>
            <legend className="text-sm font-semibold text-ink">{t.received}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {[null, ...billOptions].map((value) => (
                <button
                  key={value ?? 'exact'}
                  type="button"
                  aria-pressed={bill === value}
                  onClick={() => onReceived(value)}
                  className={cn(demoButton.chip, bill === value ? demoButton.chipOn : demoButton.chipOff)}
                >
                  {value === null ? t.exact : money(value)}
                </button>
              ))}
            </div>
            <p className="mt-2 min-h-5 text-sm font-semibold text-ink">
              {bill !== null && t.changeDue(money(bill - total))}
            </p>
          </fieldset>
        )}
        {closed ? (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface-muted p-3 text-sm">
            <span className="flex items-center gap-1.5 font-semibold text-ink">
              <Lock aria-hidden="true" className="size-4" />
              {t.shiftClosed}
            </span>
            <button type="button" onClick={onReopen} className="font-semibold text-accent hover:underline">
              {t.reopenShift}
            </button>
          </div>
        ) : (
          <button type="button" onClick={onPay} className={cn(demoButton.primary, 'w-full py-3 text-base')}>
            {t.charge(money(total))}
          </button>
        )}
      </div>
    </div>
  )
}
