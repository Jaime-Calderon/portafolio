import type { BookingMethod } from '../types/index.ts'

/**
 * Datos ficticios de la agenda de citas: duración y precio de los servicios, paquetes, clientes,
 * citas de la semana y lo cobrado en días anteriores. Los nombres de servicios y paquetes se
 * traducen en es/booking.ts y en/booking.ts, en el mismo orden que aquí.
 * Están cuadrados entre sí: sin empalmes ni citas a la hora de comida, y las sumas coinciden.
 */

/** Una cita de la agenda. Los bloques son de 30 minutos: 0 = 9:00, 19 = 18:30. */
export interface BookingSeedAppointment {
  /** Días a partir de hoy (0 = hoy). */
  day: number
  start: number
  service: number
  client: number
  status: 'booked' | 'done'
  /** Lo que ya pagó: anticipo o todo. Con paquete es 0 (se pagó al comprar el paquete). */
  paid: number
  withPackage: boolean
}

export interface BookingDemoData {
  /** Duración en bloques de 30 minutos y precio (los nombres están en es/booking.ts y en/booking.ts, en el mismo orden). */
  services: readonly { slots: number; price: number }[]
  /** Paquetes de sesiones de un servicio; `sold` = vendidos en el mes antes de hoy. */
  packages: readonly { service: number; sessions: number; price: number; sold: number }[]
  /** Clientes con cuenta. Visitas y gasto son de antes de hoy; `credits`, las sesiones que les quedan. */
  clients: readonly { name: string; visits: number; spent: number; credits?: { package: number; left: number } }[]
  /** Hoy y los 6 días siguientes. Hoy, lo de antes de las 12:30 ya pasó. */
  appointments: readonly BookingSeedAppointment[]
  /** Lo que ya se cobró hoy, antes de que llegues. */
  todayPayments: readonly { client: number; amount: number; method: BookingMethod; concept: 'full' }[]
  /** Lo cobrado cada uno de los 6 días anteriores (del más viejo a ayer), por forma de pago. */
  pastDays: readonly Record<BookingMethod, number>[]
  /** Lo cobrado en los 7 días anteriores a esos, para la comparación. */
  previousWeek: number
  /** Inasistencias de la semana y lo que dejaron sus anticipos. */
  noShows: { count: number; kept: number }
}

export const bookingDemoData: BookingDemoData = {
  // Masaje relajante, masaje profundo, facial hidratante y reflexología.
  services: [
    { slots: 2, price: 650 },
    { slots: 3, price: 890 },
    { slots: 2, price: 580 },
    { slots: 1, price: 380 },
  ],
  packages: [
    { service: 0, sessions: 5, price: 2900, sold: 6 },
    { service: 1, sessions: 3, price: 2400, sold: 3 },
    { service: 2, sessions: 4, price: 2000, sold: 4 },
  ],
  clients: [
    { name: 'Ana López', visits: 11, spent: 7840, credits: { package: 2, left: 2 } },
    { name: 'Luis Martínez', visits: 5, spent: 3560 },
    { name: 'Sofía Ramírez', visits: 0, spent: 0 },
    { name: 'Diego Torres', visits: 8, spent: 6120 },
    { name: 'Valeria Gómez', visits: 14, spent: 9870 },
    { name: 'Carlos Ruiz', visits: 3, spent: 1740 },
    { name: 'Mariana Flores', visits: 9, spent: 6450, credits: { package: 0, left: 2 } },
    { name: 'Jorge Herrera', visits: 6, spent: 2280 },
    { name: 'Paola Díaz', visits: 4, spent: 2150 },
    { name: 'Andrés Castillo', visits: 2, spent: 3800, credits: { package: 1, left: 1 } },
  ],
  appointments: [
    // Hoy: la mañana ya pasó y la cita de las 12:00 está en curso.
    { day: 0, start: 0, service: 2, client: 4, status: 'done', paid: 580, withPackage: false },
    { day: 0, start: 2, service: 2, client: 0, status: 'done', paid: 0, withPackage: true },
    { day: 0, start: 4, service: 3, client: 7, status: 'done', paid: 380, withPackage: false },
    { day: 0, start: 6, service: 1, client: 3, status: 'booked', paid: 445, withPackage: false },
    { day: 0, start: 12, service: 0, client: 6, status: 'booked', paid: 0, withPackage: true },
    { day: 0, start: 15, service: 2, client: 5, status: 'booked', paid: 0, withPackage: false },
    { day: 0, start: 17, service: 3, client: 8, status: 'booked', paid: 380, withPackage: false },
    // Mañana
    { day: 1, start: 0, service: 0, client: 1, status: 'booked', paid: 325, withPackage: false },
    { day: 1, start: 3, service: 1, client: 9, status: 'booked', paid: 0, withPackage: true },
    { day: 1, start: 8, service: 3, client: 7, status: 'booked', paid: 190, withPackage: false },
    { day: 1, start: 12, service: 0, client: 8, status: 'booked', paid: 650, withPackage: false },
    { day: 1, start: 16, service: 2, client: 4, status: 'booked', paid: 290, withPackage: false },
    // Los días que siguen: entre más lejos, más lugares libres.
    { day: 2, start: 1, service: 2, client: 5, status: 'booked', paid: 290, withPackage: false },
    { day: 2, start: 5, service: 0, client: 0, status: 'booked', paid: 325, withPackage: false },
    { day: 2, start: 12, service: 1, client: 1, status: 'booked', paid: 890, withPackage: false },
    { day: 2, start: 17, service: 3, client: 7, status: 'booked', paid: 0, withPackage: false },
    { day: 3, start: 2, service: 0, client: 6, status: 'booked', paid: 0, withPackage: true },
    { day: 3, start: 8, service: 2, client: 8, status: 'booked', paid: 290, withPackage: false },
    { day: 3, start: 14, service: 0, client: 3, status: 'booked', paid: 325, withPackage: false },
    { day: 4, start: 0, service: 1, client: 4, status: 'booked', paid: 445, withPackage: false },
    { day: 4, start: 6, service: 3, client: 5, status: 'booked', paid: 380, withPackage: false },
    { day: 4, start: 15, service: 0, client: 1, status: 'booked', paid: 325, withPackage: false },
    { day: 5, start: 4, service: 2, client: 0, status: 'booked', paid: 0, withPackage: true },
    { day: 5, start: 13, service: 0, client: 9, status: 'booked', paid: 325, withPackage: false },
    { day: 6, start: 12, service: 0, client: 7, status: 'booked', paid: 325, withPackage: false },
  ],
  todayPayments: [
    { client: 4, amount: 580, method: 'card', concept: 'full' },
    { client: 7, amount: 380, method: 'cash', concept: 'full' },
  ],
  // Suman 25,080; con lo de hoy, 26,040 en 7 días. Hace 5 días se vendió un paquete en línea.
  pastDays: [
    { online: 1240, cash: 760, card: 1160, transfer: 0 },
    { online: 3550, cash: 1030, card: 650, transfer: 580 },
    { online: 890, cash: 380, card: 1530, transfer: 650 },
    { online: 1515, cash: 1140, card: 1230, transfer: 0 },
    { online: 735, cash: 650, card: 2580, transfer: 890 },
    { online: 1605, cash: 1410, card: 580, transfer: 325 },
  ],
  previousWeek: 24350,
  noShows: { count: 1, kept: 325 },
}
