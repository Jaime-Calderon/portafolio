import { useMemo } from 'react'
import { bookingDemoData } from '../../../content/index.ts'
import type { BookingMethod, BookingPaymentState, BookingPayOption } from '../../../content/index.ts'
import { useContent } from '../../../i18n/useLanguage.ts'

/*
 * Reglas de la agenda de citas. El día va de 9:00 a 19:00 en bloques de 30 minutos
 * (bloque 0 = 9:00, bloque 19 = 18:30), con la comida de 14:00 a 15:00.
 * Las fechas son las de verdad (hoy y los 6 días que siguen); la hora de la demo es fija.
 */
const OPEN_MINUTES = 9 * 60
export const SLOT_MINUTES = 30
export const SLOT_COUNT = 20
export const SLOTS: readonly number[] = Array.from({ length: SLOT_COUNT }, (_, slot) => slot)
export const LUNCH_START = 10
export const LUNCH_SLOTS: readonly number[] = [10, 11]
/** Hoy y los 6 días siguientes. */
export const DAYS: readonly number[] = [0, 1, 2, 3, 4, 5, 6]
/** "Ahora" en la demo: hoy a las 12:30. Lo de antes ya pasó y no se puede reservar. */
export const NOW_SLOT = 7
/** El día en que se abrió la demo: de ahí salen "hoy" y los días que siguen. */
const TODAY = new Date()

export const { services, packages, clients } = bookingDemoData

export type AppointmentStatus = 'booked' | 'done' | 'noShow'

export interface Appointment {
  id: string
  client: number
  service: number
  /** Días a partir de hoy (0 = hoy). */
  day: number
  start: number
  status: AppointmentStatus
  /** Lo que ya pagó (anticipo o todo). Con paquete es 0: se pagó al comprar el paquete. */
  paid: number
  withPackage: boolean
  /** La apartaste tú en la demo. */
  isNew: boolean
}

/** Un cobro de hoy (los días anteriores vienen como totales en content/demo-data/booking.ts). */
export interface Payment {
  id: string
  client: number
  amount: number
  method: BookingMethod
  concept: 'deposit' | 'balance' | 'full' | 'package'
  /** El paquete vendido, cuando el cobro fue un paquete. */
  package?: number
}

/** Lo que el celular tiene elegido: servicio, día y hora (null si no hay hora libre). */
export interface Draft {
  service: number
  day: number
  start: number | null
}

/** Sesiones que le quedan a cada cliente de cada paquete: credits[cliente][paquete]. */
export type Credits = readonly (readonly number[])[]

export const priceOf = (service: number) => services[service]?.price ?? 0
export const lengthOf = (service: number) => services[service]?.slots ?? 1
export const depositOf = (service: number) => Math.round(priceOf(service) / 2)
/** El paquete de un servicio, o -1 si no tiene. */
export const packageOf = (service: number) => packages.findIndex((item) => item.service === service)
export const balanceOf = (appointment: Appointment) =>
  appointment.withPackage ? 0 : priceOf(appointment.service) - appointment.paid
export const firstName = (client: number) => clients[client]?.name.split(' ')[0] ?? ''

export const isPast = (day: number, slot: number) => day === 0 && slot <= NOW_SLOT
export const slotKey = (day: number, slot: number) => `${day}:${slot}`

/** ¿El bloque está dentro de esa cita? */
export const covers = (appointment: Appointment, day: number, slot: number) =>
  appointment.day === day && slot >= appointment.start && slot < appointment.start + lengthOf(appointment.service)

/** ¿Cabe el servicio empezando en ese bloque? Sin empalmes, sin comida y sin bloqueos tuyos. */
export function fits(
  appointments: readonly Appointment[],
  blocked: readonly string[],
  service: number,
  day: number,
  start: number,
) {
  if (isPast(day, start)) return false
  for (let slot = start; slot < start + lengthOf(service); slot++) {
    if (slot >= SLOT_COUNT || LUNCH_SLOTS.includes(slot) || blocked.includes(slotKey(day, slot))) return false
    if (appointments.some((appointment) => covers(appointment, day, slot))) return false
  }
  return true
}

/** La hora preferida si todavía cabe; si no, la primera libre del día. */
export function pickStart(
  appointments: readonly Appointment[],
  blocked: readonly string[],
  service: number,
  day: number,
  preferred: number | null,
) {
  if (preferred !== null && fits(appointments, blocked, service, day, preferred)) return preferred
  return SLOTS.find((slot) => fits(appointments, blocked, service, day, slot)) ?? null
}

/** Cómo puede apartar una cuenta ese servicio: el paquete propio va primero si le quedan sesiones. */
export function payOptionsFor(credits: Credits, client: number, service: number): BookingPayOption[] {
  const pack = packageOf(service)
  const left = pack >= 0 ? (credits[client]?.[pack] ?? 0) : 0
  if (left > 0) return ['usePackage', 'deposit', 'full']
  return pack >= 0 ? ['deposit', 'full', 'buyPackage'] : ['deposit', 'full']
}

export function paymentStateOf(appointment: Appointment): BookingPaymentState {
  if (appointment.status === 'done') return 'done'
  if (appointment.status === 'noShow') return 'noShow'
  if (appointment.withPackage) return 'package'
  if (balanceOf(appointment) === 0) return 'paid'
  return appointment.paid > 0 ? 'deposit' : 'unpaid'
}

export const initialAppointments = (): Appointment[] =>
  bookingDemoData.appointments.map((seed, index) => ({ ...seed, id: `seed-${index}`, isNew: false }))

export const initialPayments = (): Payment[] =>
  bookingDemoData.todayPayments.map((payment, index) => ({ ...payment, id: `seed-pay-${index}` }))

export const initialCredits = (): number[][] =>
  clients.map((client) => packages.map((_, pack) => (client.credits?.package === pack ? client.credits.left : 0)))

/** Fechas y horas en el idioma activo: "Mañana", "Mié 30", "15:30" o "3:30 PM". */
export function useBookingFormat() {
  const { locale, apps } = useContent().demos
  const { today, tomorrow, hourCycle } = apps.booking
  return useMemo(() => {
    const dateOf = (offset: number) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + offset)
    const timeFormat = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', hourCycle })
    const weekdayFormat = new Intl.DateTimeFormat(locale, { weekday: 'short' })
    const dayFormat = new Intl.DateTimeFormat(locale, { day: 'numeric' })
    const longFormat = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' })
    const capitalize = (text: string) => text.charAt(0).toLocaleUpperCase(locale) + text.slice(1)

    /** Hora de un bloque; el bloque 20 es la hora de cierre. */
    const time = (slot: number) => {
      const minutes = OPEN_MINUTES + slot * SLOT_MINUTES
      return timeFormat.format(new Date(2000, 0, 1, Math.floor(minutes / 60), minutes % 60))
    }
    const weekday = (offset: number) => capitalize(weekdayFormat.format(dateOf(offset)).replace('.', ''))
    return {
      time,
      range: (start: number, length: number) => `${time(start)} – ${time(start + length)}`,
      weekday,
      dayNumber: (offset: number) => dayFormat.format(dateOf(offset)),
      /** Hoy, Mañana o el día de la semana. */
      dayName: (offset: number) => (offset === 0 ? today : offset === 1 ? tomorrow : weekday(offset)),
      /** "Martes, 29 de diciembre". */
      longDate: (offset: number) => capitalize(longFormat.format(dateOf(offset))),
    }
  }, [locale, today, tomorrow, hourCycle])
}
