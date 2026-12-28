import { ArrowRight, BellRing, CircleCheck } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { BookingPayOption } from '../../../content/index.ts'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import {
  balanceOf,
  firstName,
  lengthOf,
  packageOf,
  packages,
  useBookingFormat,
  type Appointment,
  type Credits,
} from './booking-model.ts'
import { PhoneHeader } from './booking-ui.tsx'

interface BookingDoneProps {
  appointment: Appointment
  option: BookingPayOption
  credits: Credits
  focusHeading: boolean
  onSeeAgenda: () => void
  onBookAnother: () => void
}

/** "¡Listo!": la cita quedó apartada y el horario ya no lo puede tomar nadie más. */
export function BookingDone({ appointment, option, credits, focusHeading, onSeeAgenda, onBookAnother }: BookingDoneProps) {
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
