import { CircleCheck, HandCoins, Lock, LockOpen, MessageCircle, UtensilsCrossed, UserX, X } from 'lucide-react'
import { Fragment, useRef, useState } from 'react'
import type { BookingMethod } from '../../../content/index.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { StatTile } from '../charts.tsx'
import { demoButton, useFormatters } from '../demo-shared.ts'
import {
  balanceOf,
  clients,
  covers,
  DAYS,
  isPast,
  LUNCH_SLOTS,
  LUNCH_START,
  lengthOf,
  NOW_SLOT,
  paymentStateOf,
  priceOf,
  SLOT_COUNT,
  SLOT_MINUTES,
  slotKey,
  SLOTS,
  useBookingFormat,
} from './booking-model.ts'
import type { Appointment } from './booking-model.ts'
import { groupLabel, NewBadge, Notice, PaymentBadge } from './booking-ui.tsx'

/** Alto de cada bloque de 30 minutos en la línea de tiempo (rem). */
const ROW = 1.75
/** Aire arriba de la línea de tiempo para que la primera hora no se corte (rem). */
const TOP = 0.5
const rows = { gridTemplateRows: `repeat(${SLOT_COUNT}, ${ROW}rem)` }
const STUDIO_METHODS: readonly BookingMethod[] = ['cash', 'card', 'transfer']

interface BookingAgendaProps {
  appointments: readonly Appointment[]
  blocked: readonly string[]
  day: number
  selected: string | null
  onDay: (day: number) => void
  onSelect: (id: string) => void
  onToggleBlock: (day: number, slot: number) => void
  onCharge: (id: string, method: BookingMethod) => void
  onDone: (id: string) => void
  onNoShow: (id: string) => void
  onCancel: (id: string) => void
}

/** Agenda del negocio: el día como línea de tiempo, con lo que pagó cada cita y lo que falta. */
export function BookingAgenda(props: BookingAgendaProps) {
  const { appointments, blocked, day, selected } = props
  const t = useContent().demos.apps.booking
  const { money, number } = useFormatters()
  const f = useBookingFormat()
  const [method, setMethod] = useState<BookingMethod>('cash')
  const [notice, setNotice] = useState('')
  const detailRef = useRef<HTMLElement>(null)

  // ─── Números del día ───
  const ofDay = (value: number) =>
    appointments.filter((appointment) => appointment.day === value).sort((a, b) => a.start - b.start)
  const list = ofDay(day)
  const current = list.find((appointment) => appointment.id === selected) ?? null

  // Lo de paquete ya se pagó al comprar el paquete: no cuenta como dinero del día.
  const cash = list.filter((appointment) => !appointment.withPackage)
  const expected = cash.reduce(
    (sum, item) => sum + (item.status === 'noShow' ? item.paid : priceOf(item.service)),
    0,
  )
  const paid = cash.reduce((sum, item) => sum + item.paid, 0)
  const pending = cash
    .filter((item) => item.status === 'booked')
    .reduce((sum, item) => sum + balanceOf(item), 0)
  const withPackage = list.length - cash.length

  /**
   * Hace la acción y avisa qué pasó. Si el botón que pulsaste desaparece (cobrar, cancelar…),
   * el foco pasa al detalle, donde está el aviso.
   */

  // ─── Acciones: muestran un aviso y dejan el foco en el detalle ───
  const act = (message: string, action: () => void, moveFocus = true) => {
    action()
    setNotice(message)
    if (moveFocus) detailRef.current?.focus()
  }

  const freeSlots = SLOTS.filter(
    (slot) =>
      !LUNCH_SLOTS.includes(slot) &&
      !isPast(day, slot) &&
      !list.some((appointment) => covers(appointment, day, slot)),
  )

  return (
    <div className="space-y-5">
      {/* ─── Título y fecha ─── */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="text-lg font-bold text-ink">{t.agendaTitle}</h3>
        <p className="text-sm text-muted">{f.longDate(day)}</p>
      </div>

      {/* ─── Días de la semana, con cuántas citas tiene cada uno ─── */}
      <fieldset className="min-w-0">
        <legend className="sr-only">{t.daysLabel}</legend>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 @2xl:grid @2xl:grid-cols-7 @2xl:overflow-visible @2xl:pb-0">
          {DAYS.map((value) => {
            const count = ofDay(value).length
            const on = value === day
            return (
              <button
                key={value}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  props.onDay(value)
                  setNotice('')
                }}
                className={cn(
                  'flex w-20 shrink-0 flex-col items-center rounded-xl border px-2 py-1.5 transition @2xl:w-auto',
                  on
                    ? 'border-transparent bg-brand text-white shadow-md shadow-violet-600/20'
                    : 'border-line bg-surface text-ink hover:border-accent/50',
                )}
              >
                <span className={cn('text-xs font-semibold', on ? 'text-white/85' : 'text-muted')}>
                  {f.dayName(value)}
                </span>{' '}
                <span className="text-lg leading-tight font-bold">{f.dayNumber(value)}</span>{' '}
                <span className={cn('text-[0.7rem] whitespace-nowrap', on ? 'text-white/85' : 'text-muted')}>
                  {t.appointmentsCount(count)}
                </span>
              </button>
            )
          })}
        </div>
      </fieldset>

      {/* ─── Resumen del día ─── */}
      <div className="grid grid-cols-2 gap-3 @xl:grid-cols-4">
        <StatTile
          label={t.dayStats.count}
          value={number(list.length)}
          detail={withPackage > 0 ? t.withPackageCount(withPackage) : undefined}
        />
        <StatTile label={t.dayStats.expected} value={money(expected)} />
        <StatTile label={t.dayStats.paid} value={money(paid)} />
        <StatTile label={t.dayStats.pending} value={money(pending)} />
      </div>

      {/* ─── Línea de tiempo del día (izquierda) y detalle de la cita elegida (derecha) ─── */}
      <div className="grid gap-5 @2xl:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="relative min-w-0" style={{ paddingTop: `${TOP}rem` }}>
          {/* Fondo: las horas y sus líneas. */}
          <div aria-hidden="true" className="grid grid-cols-[3.75rem_minmax(0,1fr)]" style={rows}>
            {SLOTS.map((slot) => (
              <Fragment key={slot}>
                <span
                  className="-translate-y-2 pr-2 text-right text-[0.7rem] whitespace-nowrap text-muted tabular-nums"
                  style={{ gridRow: slot + 1, gridColumn: 1 }}
                >
                  {slot % 2 === 0 ? f.time(slot) : ''}
                </span>
                <span
                  className={cn('border-t', slot % 2 === 0 ? 'border-line' : 'border-dashed border-line/60')}
                  style={{ gridRow: slot + 1, gridColumn: 2 }}
                />
              </Fragment>
            ))}
          </div>

          {/* Encima: la comida, las citas, los bloqueos y los huecos libres, cada uno en su hora. */}
          <ol
            aria-label={`${t.agendaTitle}: ${f.longDate(day)}`}
            className="absolute right-0 bottom-0 left-[3.75rem] grid"
            style={{ ...rows, top: `${TOP}rem` }}
          >
            <li
              className="px-0.5 py-0.5"
              style={{ gridRow: `${LUNCH_START + 1} / span ${LUNCH_SLOTS.length}` }}
            >
              <span className="flex h-full items-center gap-1.5 rounded-lg bg-[repeating-linear-gradient(135deg,var(--line)_0_6px,transparent_6px_12px)] px-2 text-xs font-semibold text-muted ring-1 ring-line">
                <UtensilsCrossed aria-hidden="true" className="size-3.5 shrink-0" />
                {f.time(LUNCH_START)} · {t.lunch}
              </span>
            </li>

            {list.map((appointment) => {
              const length = lengthOf(appointment.service)
              const on = appointment.id === current?.id
              return (
                <li
                  key={appointment.id}
                  className="z-10 min-w-0 px-0.5 py-0.5"
                  style={{ gridRow: `${appointment.start + 1} / span ${length}` }}
                >
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      props.onSelect(appointment.id)
                      setNotice('')
                    }}
                    className={cn(
                      'flex h-full w-full flex-col overflow-hidden rounded-lg border px-2 py-0.5 text-left text-xs transition',
                      // Tinte sobre fondo opaco: en modo oscuro el tinte es translúcido y dejaría ver la línea de "Ahora".
                      appointment.status === 'booked' &&
                        'border-accent/30 bg-surface bg-linear-to-r from-accent-soft to-accent-soft hover:border-accent/70',
                      // Las que ya pasaron, con el fondo de la ventana: se distinguen de las que faltan.
                      appointment.status === 'done' && 'border-line bg-surface hover:border-line-strong',
                      appointment.status === 'noShow' &&
                        'border-rose-500/30 bg-surface bg-linear-to-r from-rose-500/10 to-rose-500/10 hover:border-rose-500/60',
                      on && 'ring-2 ring-accent',
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-1.5 py-0.5">
                      <span className="truncate font-semibold text-ink">
                        {f.time(appointment.start)} · {clients[appointment.client]?.name}
                      </span>{' '}
                      {appointment.isNew && <NewBadge />}
                      <span className="ml-auto shrink-0">
                        <PaymentBadge state={paymentStateOf(appointment)} />
                      </span>
                    </span>{' '}
                    <span className={cn('truncate text-muted', length === 1 && 'sr-only')}>
                      {t.services[appointment.service]}
                    </span>
                  </button>
                </li>
              )
            })}

            {freeSlots.map((slot) => {
              const isBlocked = blocked.includes(slotKey(day, slot))
              const time = f.time(slot)
              return (
                <li key={`libre-${slot}`} className="min-w-0 px-0.5 py-0.5" style={{ gridRow: slot + 1 }}>
                  <button
                    type="button"
                    aria-label={isBlocked ? t.blockedSlot(time) : t.freeSlot(time)}
                    onClick={() =>
                      act(
                        isBlocked ? t.unblockedNotice(time) : t.blockedNotice(time),
                        () => props.onToggleBlock(day, slot),
                        false,
                      )
                    }
                    className={cn(
                      'group flex h-full w-full items-center gap-1.5 rounded-lg px-2 text-left text-xs font-semibold transition',
                      isBlocked
                        ? 'bg-[repeating-linear-gradient(135deg,var(--line)_0_6px,transparent_6px_12px)] text-ink-soft ring-1 ring-line-strong hover:ring-accent'
                        : 'border border-dashed border-line text-muted hover:border-accent hover:text-accent',
                    )}
                  >
                    {isBlocked ? (
                      <Lock aria-hidden="true" className="size-3.5 shrink-0" />
                    ) : (
                      <span aria-hidden="true" className="size-3.5 shrink-0" />
                    )}
                    {isBlocked ? t.blocked : t.free}
                    <span className="ml-auto inline-flex items-center gap-1 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                      {isBlocked ? (
                        <LockOpen aria-hidden="true" className="size-3.5" />
                      ) : (
                        <Lock aria-hidden="true" className="size-3.5" />
                      )}
                      <span aria-hidden="true">{isBlocked ? '' : t.blockAction}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          {/* Debajo de las citas (z-10): no tacha el texto de la que está en curso. */}
          {day === 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 z-[5] flex items-center"
              style={{ top: `${TOP + NOW_SLOT * ROW}rem` }}
            >
              <span className="w-[3.75rem] -translate-y-px pr-2 text-right text-[0.65rem] font-bold text-rose-600 dark:text-rose-300">
                {t.now}
              </span>
              <span className="size-2 -translate-x-1 rounded-full bg-rose-500" />
              <span className="h-0.5 flex-1 -translate-x-1 bg-rose-500/80" />
            </div>
          )}
        </div>

        <aside
          ref={detailRef}
          tabIndex={-1}
          aria-label={t.detailLabel}
          className="rounded-2xl border border-line bg-surface p-4 outline-none @2xl:self-start"
        >
          {current ? (
            <AppointmentDetail
              appointment={current}
              method={method}
              onMethod={setMethod}
              onAct={act}
              onCharge={props.onCharge}
              onDone={props.onDone}
              onNoShow={props.onNoShow}
              onCancel={props.onCancel}
            />
          ) : (
            <p className="text-sm text-muted">{t.pickAppointment}</p>
          )}
          <div className="mt-3">
            <Notice>{notice}</Notice>
          </div>
        </aside>
      </div>
    </div>
  )
}

interface AppointmentDetailProps {
  appointment: Appointment
  method: BookingMethod
  onMethod: (method: BookingMethod) => void
  onAct: (message: string, action: () => void) => void
  onCharge: (id: string, method: BookingMethod) => void
  onDone: (id: string) => void
  onNoShow: (id: string) => void
  onCancel: (id: string) => void
}

function AppointmentDetail({ appointment, method, onMethod, onAct, ...actions }: AppointmentDetailProps) {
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
