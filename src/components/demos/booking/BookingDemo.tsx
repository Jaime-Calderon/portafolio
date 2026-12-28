import { useRef, useState } from 'react'
import type { BookingMethod, BookingPayOption } from '../../../content/index.ts'
import type { DemoScreenProps } from '../demo-shared.ts'
import { BookingAgenda } from './BookingAgenda.tsx'
import { BookingBook } from './BookingBook.tsx'
import { BookingConfirm } from './BookingConfirm.tsx'
import {
  balanceOf,
  depositOf,
  fits,
  initialAppointments,
  initialCredits,
  initialPayments,
  packageOf,
  packages,
  payOptionsFor,
  pickStart,
  priceOf,
  slotKey,
} from './booking-model.ts'
import type { Appointment, Draft, Payment } from './booking-model.ts'
import { BookingMoney } from './BookingMoney.tsx'
import { BookingPackages } from './BookingPackages.tsx'

/** La cuenta con la que reserva el celular: Ana, que tiene paquete de faciales. */
const DEFAULT_ACCOUNT = 0
/** Lo que propone el celular al abrir: un masaje relajante mañana, a la primera hora libre. */
const DEFAULT_SERVICE = 0
const DEFAULT_DAY = 1
/** Cita con la que abre la agenda: la que está en curso, lista para cobrar lo que falta. */
const DEFAULT_APPOINTMENT = 'seed-3'

const firstOption = (options: readonly BookingPayOption[]) => options[0] ?? 'deposit'

/**
 * Demo de la agenda de citas (un estudio de masajes ficticio). Los dos primeros pasos son el
 * celular de tu cliente y los otros tres, tu computadora; todo comparte el mismo estado: lo que
 * se aparta en el celular bloquea ese horario, cae en tu agenda y suma a tu dinero.
 */
export function BookingDemo({ step, goTo }: DemoScreenProps) {
  // ─── Estado: citas, cobros y paquetes (lo comparten los cinco pasos) ───
  const nextId = useRef(0)
  const [appointments, setAppointments] = useState(initialAppointments)
  const [blocked, setBlocked] = useState<readonly string[]>([])
  const [payments, setPayments] = useState(initialPayments)
  const [credits, setCredits] = useState(initialCredits)
  // ─── Estado: celular del cliente ───
  const [account, setAccount] = useState(DEFAULT_ACCOUNT)
  const [draft, setDraft] = useState<Draft>(() => ({
    service: DEFAULT_SERVICE,
    day: DEFAULT_DAY,
    start: pickStart(initialAppointments(), [], DEFAULT_SERVICE, DEFAULT_DAY, null),
  }))
  const [payOption, setPayOption] = useState<BookingPayOption>(() =>
    firstOption(payOptionsFor(initialCredits(), DEFAULT_ACCOUNT, DEFAULT_SERVICE)),
  )
  const [confirmed, setConfirmed] = useState<{ id: string; option: BookingPayOption } | null>(null)
  // ─── Estado: agenda ───
  const [agendaDay, setAgendaDay] = useState(0)
  const [selected, setSelected] = useState<string | null>(DEFAULT_APPOINTMENT)

  // ─── Ayudas para cambiar el estado ───
  const newId = (prefix: string) => {
    nextId.current += 1
    return `${prefix}-${nextId.current}`
  }
  const addPayment = (payment: Omit<Payment, 'id'>) =>
    setPayments((list) => [...list, { ...payment, id: newId('cobro') }])
  const patch = (id: string, change: Partial<Appointment>) =>
    setAppointments((list) => list.map((item) => (item.id === id ? { ...item, ...change } : item)))
  const addCredits = (client: number, pack: number, amount: number) =>
    setCredits((table) =>
      table.map((row, index) =>
        index === client ? row.map((left, packIndex) => (packIndex === pack ? left + amount : left)) : row,
      ),
    )

  const confirmedAppointment = confirmed ? appointments.find((item) => item.id === confirmed.id) : undefined

  // ─── Acciones del celular ───
  const changeDraft = (next: Draft) => {
    setDraft(next)
    setConfirmed(null)
    if (next.service !== draft.service) setPayOption(firstOption(payOptionsFor(credits, account, next.service)))
  }

  const changeAccount = (client: number) => {
    setAccount(client)
    setPayOption(firstOption(payOptionsFor(credits, client, draft.service)))
  }

  /** Aparta la cita: cobra en línea (o usa el paquete), bloquea el horario y la deja lista en tu agenda. */
  const book = (option: BookingPayOption) => {
    const { service, day, start } = draft
    if (start === null || !fits(appointments, blocked, service, day, start)) return
    const pack = packageOf(service)
    const packageItem = packages[pack]
    let paid = 0
    if (option === 'deposit' || option === 'full') {
      paid = option === 'deposit' ? depositOf(service) : priceOf(service)
      addPayment({ client: account, amount: paid, method: 'online', concept: option })
    } else if (packageItem && option === 'buyPackage') {
      addPayment({ client: account, amount: packageItem.price, method: 'online', concept: 'package', package: pack })
      addCredits(account, pack, packageItem.sessions - 1)
    } else if (packageItem && option === 'usePackage') {
      addCredits(account, pack, -1)
    }
    const id = newId('nueva')
    const withPackage = option === 'buyPackage' || option === 'usePackage'
    setAppointments((list) => [
      ...list,
      { id, client: account, service, day, start, status: 'booked', paid, withPackage, isNew: true },
    ])
    setConfirmed({ id, option })
    setAgendaDay(day)
    setSelected(id)
  }

  /** De vuelta a elegir horario, con la siguiente hora libre ya propuesta. */
  const restartBooking = (client: number) => {
    setConfirmed(null)
    setDraft((current) => ({
      ...current,
      start: pickStart(appointments, blocked, current.service, current.day, current.start),
    }))
    setPayOption(firstOption(payOptionsFor(credits, client, draft.service)))
    goTo(0)
  }

  // ─── Acciones del negocio ───
  const charge = (id: string, method: BookingMethod) => {
    const appointment = appointments.find((item) => item.id === id)
    if (!appointment) return
    const amount = balanceOf(appointment)
    if (amount > 0) {
      addPayment({
        client: appointment.client,
        amount,
        method,
        concept: appointment.paid > 0 ? 'balance' : 'full',
      })
    }
    patch(id, { paid: appointment.paid + amount, status: 'done' })
  }

  const cancel = (id: string) => {
    const appointment = appointments.find((item) => item.id === id)
    if (!appointment) return
    // Con paquete, la sesión regresa; un anticipo queda como saldo a favor (solo se avisa).
    if (appointment.withPackage) addCredits(appointment.client, packageOf(appointment.service), 1)
    setAppointments((list) => list.filter((item) => item.id !== id))
    if (selected === id) setSelected(null)
    if (confirmed?.id === id) setConfirmed(null)
  }

  // ─── Pantalla de cada paso ───
  if (step === 0) {
    return (
      <BookingBook
        appointments={appointments}
        blocked={blocked}
        account={account}
        draft={draft}
        onDraft={changeDraft}
        onContinue={() => goTo(1)}
      />
    )
  }

  if (step === 1) {
    return (
      <BookingConfirm
        appointments={appointments}
        blocked={blocked}
        credits={credits}
        account={account}
        draft={draft}
        payOption={payOption}
        confirmed={confirmed && confirmedAppointment ? { appointment: confirmedAppointment, option: confirmed.option } : null}
        onAccount={changeAccount}
        onPayOption={setPayOption}
        onBook={book}
        onBack={() => goTo(0)}
        onSeeAgenda={() => goTo(2)}
        onBookAnother={() => restartBooking(account)}
      />
    )
  }

  if (step === 2) {
    return (
      <BookingAgenda
        appointments={appointments}
        blocked={blocked}
        day={agendaDay}
        selected={selected}
        onDay={setAgendaDay}
        onSelect={setSelected}
        onToggleBlock={(day, slot) => {
          const key = slotKey(day, slot)
          setBlocked((list) => (list.includes(key) ? list.filter((item) => item !== key) : [...list, key]))
        }}
        onCharge={charge}
        onDone={(id) => patch(id, { status: 'done' })}
        onNoShow={(id) => patch(id, { status: 'noShow' })}
        onCancel={cancel}
      />
    )
  }

  if (step === 3) return <BookingMoney appointments={appointments} payments={payments} goTo={goTo} />

  return (
    <BookingPackages
      appointments={appointments}
      payments={payments}
      credits={credits}
      onSell={(pack, client, method) => {
        const item = packages[pack]
        if (!item) return
        addPayment({ client, amount: item.price, method, concept: 'package', package: pack })
        addCredits(client, pack, item.sessions)
      }}
      onBookFor={(client) => {
        setAccount(client)
        restartBooking(client)
      }}
    />
  )
}
