import { CalendarPlus, HandCoins, ShoppingBag, Ticket } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import type { BookingMethod } from '../../../content/index.ts'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton, demoField } from '../demo-shared.ts'
import {
  clients,
  packages,
  priceOf,
  useBookingFormat,
  type Appointment,
  type Credits,
  type Payment,
} from './booking-model.ts'
import { Avatar, groupLabel, Notice } from './booking-ui.tsx'

const STUDIO_METHODS: readonly BookingMethod[] = ['cash', 'card', 'transfer']
/** Lo que propone el formulario de venta: el paquete de masajes para Luis, que no tiene paquete. */
const DEFAULT_CLIENT = 1

interface BookingPackagesProps {
  appointments: readonly Appointment[]
  payments: readonly Payment[]
  credits: Credits
  onSell: (pack: number, client: number, method: BookingMethod) => void
  onBookFor: (client: number) => void
}

/** Paquetes de sesiones y cuentas de clientes: visitas, gasto, sesiones que les quedan y próxima cita. */
export function BookingPackages({ appointments, payments, credits, onSell, onBookFor }: BookingPackagesProps) {
  const t = useContent().demos.apps.booking
  const { money, number } = useFormatters()
  const f = useBookingFormat()
  const [pack, setPack] = useState(0)
  const [client, setClient] = useState(DEFAULT_CLIENT)
  const [method, setMethod] = useState<BookingMethod>('cash')
  const [notice, setNotice] = useState('')

  // ─── Cuentas por paquete y por cliente ───
  const sold = (index: number) =>
    (packages[index]?.sold ?? 0) +
    payments.filter((payment) => payment.concept === 'package' && payment.package === index).length
  const toUse = (index: number) => credits.reduce((sum, row) => sum + (row[index] ?? 0), 0)
  const visitsOf = (index: number) =>
    (clients[index]?.visits ?? 0) +
    appointments.filter((appointment) => appointment.client === index && appointment.status === 'done').length
  const spentOf = (index: number) =>
    (clients[index]?.spent ?? 0) +
    payments.filter((payment) => payment.client === index).reduce((sum, payment) => sum + payment.amount, 0)
  const nextOf = (index: number) =>
    appointments
      .filter((appointment) => appointment.client === index && appointment.status === 'booked')
      .sort((a, b) => a.day - b.day || a.start - b.start)[0]

  // ─── Vender un paquete en el mostrador ───
  const sell = (event: FormEvent) => {
    event.preventDefault()
    const item = packages[pack]
    if (!item) return
    onSell(pack, client, method)
    setNotice(t.soldNotice(t.packages[pack] ?? '', clients[client]?.name ?? '', money(item.price), t.methods[method]))
  }

  return (
    <div className="space-y-6">
      {/* ─── Paquetes a la venta ─── */}
      <section>
        <h3 className="text-lg font-bold text-ink">{t.packagesTitle}</h3>
        <ul className="mt-3 grid gap-3 @2xl:grid-cols-3">
          {packages.map((item, index) => {
            const regular = item.sessions * priceOf(item.service)
            return (
              <li key={t.packages[index]} className="flex flex-col rounded-2xl border border-line bg-surface p-4">
                <p className="flex items-center gap-2 font-semibold text-ink">
                  <Ticket aria-hidden="true" className="size-4 shrink-0 text-accent" />
                  {t.packages[index]}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-ink">{money(item.price)}</p>
                <p className="text-xs text-muted">
                  {t.packageSessions(item.sessions)} · {t.packageSavings(money(regular - item.price))}
                </p>
                {/* mt-auto: las cifras quedan alineadas abajo aunque un nombre ocupe dos líneas. */}
                <div className="mt-auto pt-3">
                  <dl className="grid grid-cols-2 gap-2 border-t border-line pt-3 text-xs">
                    <div>
                      <dt className="text-muted">{t.soldThisMonth}</dt>
                      <dd className="mt-0.5 text-base font-bold text-ink tabular-nums">{number(sold(index))}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">{t.sessionsToUse}</dt>
                      <dd className="mt-0.5 text-base font-bold text-ink tabular-nums">{number(toUse(index))}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      {/* ─── Vender un paquete ─── */}
      <form onSubmit={sell} className="rounded-2xl border border-dashed border-line-strong p-4">
        <h4 className="flex items-center gap-2 font-semibold text-ink">
          <ShoppingBag aria-hidden="true" className="size-4 shrink-0 text-accent" />
          {t.sellTitle}
        </h4>
        <div className="mt-3 grid gap-3 @xl:grid-cols-2">
          <label className="block text-xs font-semibold text-muted">
            {t.sellPackage}
            <select value={pack} onChange={(event) => setPack(Number(event.target.value))} className={demoField}>
              {packages.map((item, index) => (
                <option key={t.packages[index]} value={index}>
                  {t.packages[index]} · {money(item.price)}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold text-muted">
            {t.sellClient}
            <select value={client} onChange={(event) => setClient(Number(event.target.value))} className={demoField}>
              {clients.map((item, index) => (
                <option key={item.name} value={index}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <fieldset className="mt-3">
          <legend className={groupLabel}>{t.methodLabel}</legend>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {STUDIO_METHODS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === method}
                onClick={() => setMethod(option)}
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
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button type="submit" className={demoButton.primary}>
            <HandCoins aria-hidden="true" className="size-4" />
            {t.sellButton(money(packages[pack]?.price ?? 0))}
          </button>
          <Notice>{notice}</Notice>
        </div>
      </form>

      {/* ─── Clientes ─── */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-lg font-bold text-ink">{t.clientsTitle}</h3>
          <p className="text-sm text-muted">{t.clientsCount(clients.length)}</p>
        </div>
        <table className="mt-3 w-full text-sm">
          <thead>
            <tr className="border-b border-line text-xs text-muted">
              <th scope="col" className="py-2 text-left font-semibold">
                {t.columns.client}
              </th>
              <th scope="col" className="hidden py-2 pl-2 text-right font-semibold @xl:table-cell">
                {t.columns.visits}
              </th>
              <th scope="col" className="hidden py-2 pl-2 text-right font-semibold @xl:table-cell">
                {t.columns.spent}
              </th>
              <th scope="col" className="py-2 pl-3 text-left font-semibold">
                {t.columns.package}
              </th>
              <th scope="col" className="hidden py-2 pl-2 text-left font-semibold @2xl:table-cell">
                {t.columns.next}
              </th>
              <th scope="col" className="py-2 pl-2">
                <span className="sr-only">{t.book}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {clients.map((item, index) => {
              const visits = visitsOf(index)
              const spent = spentOf(index)
              const next = nextOf(index)
              const owned = (credits[index] ?? [])
                .map((left, packIndex) => ({ left, packIndex }))
                .filter((entry) => entry.left > 0)
              return (
                <tr key={item.name} className="border-b border-line/60 align-middle">
                  <th scope="row" className="py-2 text-left font-medium">
                    <span className="flex items-center gap-2">
                      <Avatar client={index} className="size-7" />
                      <span className="min-w-0">
                        <span className="block text-ink">
                          {item.name}
                          {visits === 0 && (
                            <span className="ml-1.5 hidden rounded-full bg-accent-soft px-1.5 py-0.5 text-[0.65rem] font-semibold text-accent-soft-ink @xl:inline">
                              {t.firstVisit}
                            </span>
                          )}
                        </span>
                        <span className="block text-xs font-normal text-muted @xl:hidden">
                          {visits === 0 ? t.firstVisit : `${t.visitsCount(visits)} · ${money(spent)}`}
                        </span>
                      </span>
                    </span>
                  </th>
                  <td className="hidden py-2 pl-2 text-right text-ink-soft tabular-nums @xl:table-cell">
                    {number(visits)}
                  </td>
                  <td className="hidden py-2 pl-2 text-right text-ink-soft tabular-nums @xl:table-cell">
                    {money(spent)}
                  </td>
                  <td className="py-2 pl-3">
                    {owned.length > 0 ? (
                      owned.map(({ left, packIndex }) => (
                        <span key={packIndex} className="block">
                          <span className="font-semibold text-ink">{t.sessionsLeft(left)}</span>{' '}
                          <span className="block text-xs text-muted">
                            {t.services[packages[packIndex]?.service ?? 0]}
                          </span>
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-muted">{t.noPackage}</span>
                    )}
                  </td>
                  <td className="hidden py-2 pl-2 text-ink-soft @2xl:table-cell">
                    {next ? (
                      `${f.dayName(next.day)} · ${f.time(next.start)}`
                    ) : (
                      <span className="text-xs text-muted">{t.noNext}</span>
                    )}
                  </td>
                  <td className="py-2 pl-2 text-right">
                    <button
                      type="button"
                      aria-label={t.bookFor(item.name)}
                      onClick={() => onBookFor(index)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2 py-1.5 text-xs font-semibold text-accent transition hover:border-accent"
                    >
                      <CalendarPlus aria-hidden="true" className="size-4" />
                      <span className="hidden @md:inline">{t.book}</span>
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>
    </div>
  )
}
