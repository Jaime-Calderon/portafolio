import { ArrowRight } from 'lucide-react'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import {
  DAYS,
  firstName,
  fits,
  isPast,
  LUNCH_SLOTS,
  pickStart,
  services,
  SLOT_COUNT,
  SLOT_MINUTES,
  SLOTS,
  useBookingFormat,
  type Appointment,
  type Draft,
} from './booking-model.ts'
import { groupLabel, PhoneHeader } from './booking-ui.tsx'

interface BookingBookProps {
  appointments: readonly Appointment[]
  blocked: readonly string[]
  account: number
  draft: Draft
  onDraft: (draft: Draft) => void
  onContinue: () => void
}

/** Celular del cliente: elige servicio, día y una hora en la que de verdad quepa. */
export function BookingBook({ appointments, blocked, account, draft, onDraft, onContinue }: BookingBookProps) {
  const t = useContent().demos.apps.booking
  const { money } = useFormatters()
  const f = useBookingFormat()

  // ─── Horas que caben y hora elegida ───
  const length = services[draft.service]?.slots ?? 1
  const canStart = (day: number, slot: number) => fits(appointments, blocked, draft.service, day, slot)
  // Horas que se muestran: sin la comida, sin las que terminan después del cierre y, hoy, sin las que ya pasaron.
  const times = SLOTS.filter(
    (slot) => !LUNCH_SLOTS.includes(slot) && slot + length <= SLOT_COUNT && !isPast(draft.day, slot),
  )
  const hasTimes = times.some((slot) => canStart(draft.day, slot))
  const start = draft.start !== null && canStart(draft.day, draft.start) ? draft.start : null

  // Al cambiar de servicio o de día se conserva la hora si todavía cabe; si no, se toma la primera libre.
  const choose = (service: number, day: number) =>
    onDraft({ service, day, start: pickStart(appointments, blocked, service, day, draft.start) })

  return (
    <div className="flex h-full flex-col">
      {/* ─── Saludo y título ─── */}
      <div className="flex-1 overflow-y-auto px-5 pt-12 pb-5">
        <PhoneHeader account={account} />
        <p className="mt-4 text-sm text-muted">{t.hello(firstName(account))}</p>
        <h3 className="text-xl font-bold text-ink">{t.bookTitle}</h3>

        {/* ─── Servicio ─── */}
        <section className="mt-4">
          <h4 className={groupLabel}>{t.serviceLabel}</h4>
          {/* Dos columnas: así las horas se alcanzan a ver sin desplazarse tanto. */}
          <ul className="mt-2 grid grid-cols-2 gap-2">
            {services.map((service, index) => {
              const selected = index === draft.service
              return (
                <li key={t.services[index]}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => choose(index, draft.day)}
                    className={cn(
                      'flex size-full flex-col rounded-2xl border p-2.5 text-left transition',
                      selected ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:border-line-strong',
                    )}
                  >
                    <span className="text-sm leading-snug font-semibold text-ink">{t.services[index]}</span>{' '}
                    <span className="mt-auto pt-1 text-xs text-muted">
                      {t.minutes(service.slots * SLOT_MINUTES)} ·{' '}
                      <span className="font-bold text-ink">{money(service.price)}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        {/* ─── Día ─── */}
        <section className="mt-5">
          <h4 className={groupLabel}>{t.dayLabel}</h4>
          <ul className="-mx-5 mt-2 flex gap-2 overflow-x-auto px-5 pb-1">
            {DAYS.map((day) => {
              const open = SLOTS.some((slot) => canStart(day, slot))
              const selected = day === draft.day
              return (
                <li key={day} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={selected}
                    disabled={!open}
                    onClick={() => choose(draft.service, day)}
                    className={cn(
                      'flex w-16 flex-col items-center rounded-2xl border py-2 transition disabled:cursor-not-allowed disabled:opacity-45',
                      selected
                        ? 'border-transparent bg-brand text-white shadow-md shadow-violet-600/25'
                        : 'border-line bg-surface text-ink hover:border-line-strong',
                    )}
                  >
                    <span className={cn('text-[0.7rem] font-semibold', selected ? 'text-white/85' : 'text-muted')}>
                      {f.dayName(day)}
                    </span>{' '}
                    <span className="text-lg leading-tight font-bold">{f.dayNumber(day)}</span>
                    {!open && <span className="text-[0.65rem] font-semibold"> {t.dayFull}</span>}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        {/* ─── Hora ─── */}
        <section className="mt-5">
          <h4 className={groupLabel}>{t.timeLabel}</h4>
          {hasTimes ? (
            <>
              <p className="mt-1 text-xs text-muted">{t.takenHint}</p>
              <ul className="mt-2 grid grid-cols-3 gap-2">
                {times.map((slot) => {
                  const free = canStart(draft.day, slot)
                  const selected = slot === start
                  return (
                    <li key={slot}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        aria-label={free ? undefined : `${f.time(slot)}, ${t.taken}`}
                        disabled={!free}
                        onClick={() => onDraft({ ...draft, start: slot })}
                        className={cn(
                          'w-full rounded-xl border py-2 text-sm font-semibold whitespace-nowrap tabular-nums transition',
                          selected
                            ? 'border-transparent bg-brand text-white shadow-md shadow-violet-600/25'
                            : free
                              ? 'border-line bg-surface text-ink hover:border-accent hover:text-accent'
                              : 'cursor-not-allowed border-dashed border-line text-muted line-through opacity-60',
                        )}
                      >
                        {f.time(slot)}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </>
          ) : (
            <p className="mt-2 rounded-2xl bg-surface-muted p-3 text-sm text-ink-soft">{t.noTimes}</p>
          )}
        </section>
      </div>

      {/* ─── Botón de continuar, fijo abajo ─── */}
      <div className="border-t border-line bg-surface/90 px-5 pt-3 pb-5">
        <button
          type="button"
          disabled={start === null}
          onClick={onContinue}
          className={cn(demoButton.primary, 'w-full rounded-2xl py-3')}
        >
          {start === null ? t.pickTime : t.continueTo(f.dayName(draft.day), f.time(start))}
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  )
}
