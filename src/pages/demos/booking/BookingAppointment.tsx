import { CircleCheck, HandCoins, MessageCircle, UserX, X } from 'lucide-react'
import type { BookingMethod } from '../../../content/index.ts'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import {
  balanceOf,
  clients,
  lengthOf,
  paymentStateOf,
  priceOf,
  SLOT_MINUTES,
  useBookingFormat,
  type Appointment,
} from './booking-model.ts'
import { groupLabel, NewBadge, PaymentBadge } from './booking-ui.tsx'

const STUDIO_METHODS: readonly BookingMethod[] = ['cash', 'card', 'transfer']

interface BookingAppointmentProps {
  appointment: Appointment
  method: BookingMethod
  onMethod: (method: BookingMethod) => void
  onAct: (message: string, action: () => void) => void
  onCharge: (id: string, method: BookingMethod) => void
  onDone: (id: string) => void
  onNoShow: (id: string) => void
  onCancel: (id: string) => void
}

/** La cita elegida en la agenda: qué pagó, qué falta y qué se puede hacer con ella. */
export function BookingAppointment({ appointment, method, onMethod, onAct, ...actions }: BookingAppointmentProps) {
  const t = useContent().demos.apps.booking
  const { money } = useFormatters()
  const f = useBookingFormat()
  const { id, client, service, day, start, status, paid, withPackage } = appointment
  const length = lengthOf(service)
  const balance = balanceOf(appointment)
  const name = clients[client]?.name ?? ''

  const facts: { label: string; value: string; strong?: boolean }[] = [
    { label: t.detail.when, value: `${f.dayName(day)} · ${f.range(start, length)}` },
    { label: t.detail.price, value: money(priceOf(service)) },
    { label: t.detail.paid, value: withPackage ? t.states.package : money(paid) },
  ]
  if (status === 'booked' && balance > 0) facts.push({ label: t.detail.balance, value: money(balance), strong: true })

  // ─── Acciones ───
  const cancel = () => {
    const extra = paid > 0 ? t.creditNote(money(paid)) : withPackage ? t.sessionBackNote : ''
    onAct(`${t.cancelledNotice(name)}${extra ? ` ${extra}` : ''}`, () => actions.onCancel(id))
  }
  const cancelButton = (
    <button type="button" onClick={cancel} className={cn(demoButton.secondary, 'grow px-3 py-2 text-xs')}>
      <X aria-hidden="true" className="size-4" />
      {t.cancel}
    </button>
  )

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5">
        {appointment.isNew && <NewBadge />}
        <PaymentBadge state={paymentStateOf(appointment)} />
      </div>
      <h4 className="mt-2 font-bold text-ink">{name}</h4>
      <p className="text-sm text-muted">
        {t.services[service]} · <span className="whitespace-nowrap">{t.minutes(length * SLOT_MINUTES)}</span>
      </p>
      <dl className="mt-3 space-y-1.5 text-sm">
        {facts.map((fact) => (
          <div key={fact.label} className="flex justify-between gap-3">
            <dt className="text-muted">{fact.label}</dt>
            <dd className={cn('text-right', fact.strong ? 'font-bold text-ink' : 'font-medium text-ink-soft')}>
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      {status === 'booked' && (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
          <MessageCircle aria-hidden="true" className="size-3.5 shrink-0" />
          {day === 0 ? t.reminderSent : t.reminderScheduled}
        </p>
      )}

      {/* ─── Hoy: cobrar lo que falta, marcar que no llegó o cancelar ─── */}
      {status === 'booked' && day === 0 && (
        <div className="mt-4 space-y-3">
          {balance > 0 ? (
            <>
              <fieldset>
                <legend className={groupLabel}>{t.methodLabel}</legend>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {STUDIO_METHODS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={option === method}
                      onClick={() => onMethod(option)}
                      className={cn(
                        demoButton.chip,
                        'px-2.5 py-1 text-xs',
                        option === method ? demoButton.chipOn : demoButton.chipOff,
                      )}
                    >
                      {t.methods[option]}
                    </button>
                  ))}
                </div>
              </fieldset>
              <button
                type="button"
                onClick={() =>
                  onAct(t.chargedNotice(money(balance), t.methods[method]), () => actions.onCharge(id, method))
                }
                className={cn(demoButton.primary, 'w-full')}
              >
                <HandCoins aria-hidden="true" className="size-4" />
                {t.chargeAndClose(money(balance))}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onAct(t.doneNotice, () => actions.onDone(id))}
              className={cn(demoButton.primary, 'w-full')}
            >
              <CircleCheck aria-hidden="true" className="size-4" />
              {t.markDone}
            </button>
          )}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                onAct(t.noShowNote(paid > 0 ? money(paid) : null), () => actions.onNoShow(id))
              }
              className={cn(demoButton.secondary, 'grow px-3 py-2 text-xs')}
            >
              <UserX aria-hidden="true" className="size-4" />
              {t.markNoShow}
            </button>
            {cancelButton}
          </div>
        </div>
      )}

      {/* ─── Otro día: solo se puede cancelar ─── */}
      {status === 'booked' && day > 0 && (
        <div className="mt-4 space-y-3">
          {balance > 0 && <p className="text-xs text-muted">{t.chargeOnDay}</p>}
          <div className="flex">{cancelButton}</div>
        </div>
      )}

      {/* ─── Ya atendida o no llegó ─── */}
      {status === 'done' && (
        <p className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          <CircleCheck aria-hidden="true" className="size-4 shrink-0" />
          {t.doneNote}
        </p>
      )}
      {status === 'noShow' && (
        <p className="mt-4 text-sm text-ink-soft">{t.noShowNote(paid > 0 ? money(paid) : null)}</p>
      )}
    </div>
  )
}
