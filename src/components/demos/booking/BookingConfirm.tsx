import { ArrowRight, BellRing, CalendarDays, CalendarX2, ChevronLeft, CircleCheck, Clock, CreditCard, ShieldCheck } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { BookingPayOption } from '../../../content/index.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton, useFormatters } from '../demo-shared.ts'
import {
  balanceOf,
  clients,
  depositOf,
  firstName,
  fits,
  lengthOf,
  packageOf,
  packages,
  payOptionsFor,
  priceOf,
  SLOT_MINUTES,
  useBookingFormat,
} from './booking-model.ts'
import type { Appointment, Credits, Draft } from './booking-model.ts'
import { Avatar, groupLabel, PhoneHeader } from './booking-ui.tsx'

/** Cuentas de prueba que ofrece el celular: con paquete, frecuente y nueva. */
const TEST_ACCOUNTS: readonly number[] = [0, 1, 2]

interface BookingConfirmProps {
  appointments: readonly Appointment[]
  blocked: readonly string[]
  credits: Credits
  account: number
  draft: Draft
  payOption: BookingPayOption
  /** La cita que se acaba de apartar, con la forma en que se pagó. */
  confirmed: { appointment: Appointment; option: BookingPayOption } | null
  onAccount: (client: number) => void
  onPayOption: (option: BookingPayOption) => void
  onBook: (option: BookingPayOption) => void
  onBack: () => void
  onSeeAgenda: () => void
  onBookAnother: () => void
}

/** Celular del cliente: resumen, cuenta, forma de pago y confirmación. */
export function BookingConfirm(props: BookingConfirmProps) {
  const { appointments, blocked, credits, account, draft, payOption, confirmed, onBack } = props
  const t = useContent().demos.apps.booking
  const { money } = useFormatters()
  const f = useBookingFormat()
  const [accountsOpen, setAccountsOpen] = useState(false)
  // Solo cuando apartas aquí mismo el foco pasa al mensaje de "¡Listo!" (no al volver a este paso).
  const [justBooked, setJustBooked] = useState(false)
  const accountsId = useId()

  // ─── Ya apartada: confirmación ───
  if (confirmed) {
    return (
      <Done
        {...confirmed}
        credits={credits}
        focusHeading={justBooked}
        onSeeAgenda={props.onSeeAgenda}
        onBookAnother={props.onBookAnother}
      />
    )
  }

  const { service, day, start } = draft
  const ready = start !== null && fits(appointments, blocked, service, day, start)
  const price = priceOf(service)
  const pack = packageOf(service)
  const packageItem = packages[pack]
  const left = pack >= 0 ? (credits[account]?.[pack] ?? 0) : 0
  const options = payOptionsFor(credits, account, service)
  const option = options.includes(payOption) ? payOption : (options[0] ?? 'deposit')

  // ─── Lo que cuesta y explica cada forma de apartar ───
  const amountOf = (item: BookingPayOption) =>
    item === 'deposit' ? depositOf(service) : item === 'full' ? price : item === 'buyPackage' ? (packageItem?.price ?? 0) : 0
  const detailOf = (item: BookingPayOption) => {
    if (item === 'deposit') return t.depositDetail(money(price - depositOf(service)))
    if (item === 'full') return t.fullDetail
    if (item === 'buyPackage' && packageItem)
      return t.buyPackageDetail(t.packages[pack] ?? '', money(packageItem.sessions * price - packageItem.price))
    return t.usePackageDetail(left, packageItem?.sessions ?? 0)
  }
  const amount = amountOf(option)
  const accounts = TEST_ACCOUNTS.includes(account) ? TEST_ACCOUNTS : [account, ...TEST_ACCOUNTS]
  const accountDetail = (client: number) => {
    const owned = credits[client]?.findIndex((value) => value > 0) ?? -1
    if (owned >= 0) return t.packageLeft(t.packages[owned] ?? '', credits[client]?.[owned] ?? 0)
    const visits = clients[client]?.visits ?? 0
    return visits === 0 ? t.firstVisit : t.visitsCount(visits)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-5 pt-12 pb-5">
        {/* ─── Regresar y título ─── */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onBack}
            aria-label={t.back}
            className="-ml-2 grid size-9 shrink-0 place-items-center rounded-full text-ink-soft transition hover:bg-surface-muted hover:text-ink"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <h3 className="text-lg font-bold text-ink">{t.confirmTitle}</h3>
        </div>

        {ready && start !== null ? (
          <>
            {/* ─── Resumen de la cita: servicio, día y hora ─── */}
            <div className="relative mt-3 overflow-hidden rounded-3xl bg-brand p-4 text-white shadow-lg shadow-violet-600/30">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-grid-white [mask-image:linear-gradient(to_bottom,black,transparent)]"
              />
              <div className="relative">
                <p className="font-bold">{t.services[service]}</p>
                <p className="text-sm text-white/85">
                  {t.minutes(lengthOf(service) * SLOT_MINUTES)} · {money(price)}
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm font-semibold">
                  <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
                  {day <= 1 ? `${f.dayName(day)} · ${f.longDate(day)}` : f.longDate(day)}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold">
                  <Clock aria-hidden="true" className="size-4 shrink-0" />
                  {f.range(start, lengthOf(service))}
                </p>
              </div>
            </div>

            {/* ─── Cuenta con la que se reserva (se puede cambiar por otra de prueba) ─── */}
            <section className="mt-4">
              <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
                <Avatar client={account} />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-muted">{t.bookingAs}</span>{' '}
                  <span className="block truncate text-sm font-semibold text-ink">{clients[account]?.name}</span>
                </span>
                <button
                  type="button"
                  aria-expanded={accountsOpen}
                  aria-controls={accountsId}
                  onClick={() => setAccountsOpen((value) => !value)}
                  className="text-sm font-semibold text-accent hover:underline"
                >
                  {t.change}
                </button>
              </div>
              <div id={accountsId} hidden={!accountsOpen} className="mt-2">
                <p id={`${accountsId}-titulo`} className={groupLabel}>
                  {t.accountsLabel}
                </p>
                <ul aria-labelledby={`${accountsId}-titulo`} className="mt-1.5 space-y-1.5">
                  {accounts.map((client) => (
                    <li key={client}>
                      <button
                        type="button"
                        aria-pressed={client === account}
                        onClick={() => {
                          props.onAccount(client)
                          setAccountsOpen(false)
                        }}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition',
                          client === account
                            ? 'border-accent bg-accent-soft'
                            : 'border-line bg-surface hover:border-line-strong',
                        )}
                      >
                        <Avatar client={client} />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-ink">{clients[client]?.name}</span>{' '}
                          <span className="block text-xs text-muted">{accountDetail(client)}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* ─── Formas de apartar ─── */}
            <section className="mt-5">
              <h4 className={groupLabel}>{t.payLabel}</h4>
              <ul className="mt-2 space-y-2">
                {options.map((item) => {
                  const selected = item === option
                  const value = amountOf(item)
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => props.onPayOption(item)}
                        className={cn(
                          'flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition',
                          selected ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:border-line-strong',
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border-2',
                            selected ? 'border-accent' : 'border-line-strong',
                          )}
                        >
                          {selected && <span className="size-2 rounded-full bg-accent" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-ink">{t.payOptions[item]}</span>{' '}
                          <span className="block text-xs leading-relaxed text-muted">{detailOf(item)}</span>
                        </span>{' '}
                        <span className="text-sm font-bold whitespace-nowrap text-ink">
                          {value > 0 ? money(value) : t.noCharge}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>

            {/* ─── Lo que se cobra y política de cancelación ─── */}
            {amount > 0 && (
              <p className="mt-4 flex items-center gap-2 rounded-2xl bg-surface-muted px-3 py-2.5 text-sm font-medium text-ink-soft">
                <CreditCard aria-hidden="true" className="size-4 shrink-0 text-accent" />
                {t.savedCard}
              </p>
            )}
            <p className="mt-3 flex gap-2 text-xs leading-relaxed text-muted">
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              {t.policy}
            </p>
          </>
        ) : (
          // ─── El horario se ocupó mientras tanto ───
          <div className="mt-10 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
              <CalendarX2 aria-hidden="true" className="size-7" />
            </span>
            <p className="mt-4 font-bold text-ink">{t.slotGoneTitle}</p>
            <p className="mt-1 text-sm text-muted">{t.slotGoneText}</p>
            <button type="button" onClick={onBack} className={cn(demoButton.primary, 'mt-6 w-full rounded-2xl')}>
              {t.pickAnother}
            </button>
          </div>
        )}
      </div>

      {/* ─── Botón de pagar, fijo abajo ─── */}
      {ready && (
        <div className="border-t border-line bg-surface/90 px-5 pt-3 pb-4">
          <button
            type="button"
            onClick={() => {
              setJustBooked(true)
              props.onBook(option)
            }}
            className={cn(demoButton.primary, 'w-full rounded-2xl py-3')}
          >
            {amount > 0 ? t.payButton(money(amount)) : t.usePackageButton}
          </button>
          <p className="mt-1.5 text-center text-[0.7rem] text-muted">{t.simulated}</p>
        </div>
      )}
    </div>
  )
}

interface DoneProps {
  appointment: Appointment
  option: BookingPayOption
  credits: Credits
  focusHeading: boolean
  onSeeAgenda: () => void
  onBookAnother: () => void
}

/** "¡Listo!": la cita quedó apartada y el horario ya no lo puede tomar nadie más. */
function Done({ appointment, option, credits, focusHeading, onSeeAgenda, onBookAnother }: DoneProps) {
  const t = useContent().demos.apps.booking
  const { money } = useFormatters()
  const f = useBookingFormat()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { client, service, day, start } = appointment
  const pack = packageOf(service)
  const left = pack >= 0 ? (credits[client]?.[pack] ?? 0) : 0

  useEffect(() => {
    if (focusHeading) headingRef.current?.focus()
  }, [focusHeading])

  const payment =
    option === 'deposit'
      ? t.donePayment.deposit(money(appointment.paid), money(balanceOf(appointment)))
      : option === 'full'
        ? t.donePayment.full(money(appointment.paid))
        : option === 'buyPackage'
          ? t.donePayment.buyPackage(money(packages[pack]?.price ?? 0), left)
          : t.donePayment.usePackage(left)

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-5 pt-12 pb-5">
        <PhoneHeader account={client} />
        <div className="mt-8 text-center motion-safe:animate-fade-up">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
            <CircleCheck aria-hidden="true" className="size-9" />
          </span>
          <h3 ref={headingRef} tabIndex={-1} className="mt-4 text-xl font-bold text-ink outline-none">
            {t.doneTitle(firstName(client))}
          </h3>
          <p className="text-sm text-muted">{t.doneSubtitle}</p>
        </div>
        <div className="mt-6 rounded-2xl border border-line bg-surface p-4 text-sm">
          <p className="font-semibold text-ink">{t.services[service]}</p>
          <p className="mt-1 text-muted">{day <= 1 ? `${f.dayName(day)} · ${f.longDate(day)}` : f.longDate(day)}</p>
          <p className="text-muted">{f.range(start, lengthOf(service))}</p>
          <p className="mt-3 border-t border-line pt-3 text-ink-soft">{payment}</p>
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-ink-soft">
          <BellRing aria-hidden="true" className="size-4 shrink-0 text-accent" />
          {t.doneReminder}
        </p>
      </div>
      <div className="space-y-2 border-t border-line bg-surface/90 px-5 pt-3 pb-5">
        <button type="button" onClick={onSeeAgenda} className={cn(demoButton.primary, 'w-full rounded-2xl py-3')}>
          {t.seeAgenda}
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
        <button type="button" onClick={onBookAnother} className={cn(demoButton.secondary, 'w-full rounded-2xl')}>
          {t.bookAnother}
        </button>
      </div>
    </div>
  )
}
