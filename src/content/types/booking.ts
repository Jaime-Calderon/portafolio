import type { DemoAppContent } from './demos.ts'

/** Forma de los textos de la demo "Agenda de citas". Cada bloque es una pantalla o una parte de ella. */

/** Formas de pago de la agenda: en línea al reservar, o en el estudio. */
export type BookingMethod = 'online' | 'cash' | 'card' | 'transfer'

/** Cómo aparta el cliente su cita desde el celular. */
export type BookingPayOption = 'deposit' | 'full' | 'buyPackage' | 'usePackage'

/** Cómo va pagada una cita (cada estado lleva color, ícono y texto). */
export type BookingPaymentState = 'done' | 'noShow' | 'package' | 'paid' | 'deposit' | 'unpaid'

export interface BookingDemoContent extends DemoAppContent {
  // ─── Negocio, horario, servicios y paquetes ───
  /** Nombre del negocio en el celular. */
  business: string
  /** Reloj de 24 horas (h23) o de 12 (h12). */
  hourCycle: 'h23' | 'h12'
  today: string
  tomorrow: string
  minutes: (value: number) => string
  /** Nombres de los servicios, en el orden de demo-data/booking.ts (ahí están duración y precio). */
  services: readonly string[]
  /** Nombres de los paquetes, en el orden de demo-data/booking.ts. */
  packages: readonly string[]

  // ─── Celular: reservar ───
  hello: (name: string) => string
  bookTitle: string
  serviceLabel: string
  dayLabel: string
  dayFull: string
  timeLabel: string
  takenHint: string
  /** Se agrega al nombre accesible de un horario ocupado. */
  taken: string
  noTimes: string
  continueTo: (day: string, time: string) => string
  pickTime: string

  // ─── Celular: pagar y apartar ───
  confirmTitle: string
  back: string
  bookingAs: string
  change: string
  accountsLabel: string
  firstVisit: string
  visitsCount: (count: number) => string
  /** Paquete que ya tiene una cuenta: "4 faciales · quedan 2". */
  packageLeft: (name: string, left: number) => string
  payLabel: string
  payOptions: Record<BookingPayOption, string>
  depositDetail: (rest: string) => string
  fullDetail: string
  buyPackageDetail: (name: string, savings: string) => string
  usePackageDetail: (left: number, total: number) => string
  noCharge: string
  savedCard: string
  payButton: (amount: string) => string
  usePackageButton: string
  simulated: string
  policy: string
  slotGoneTitle: string
  slotGoneText: string
  pickAnother: string
  doneTitle: (name: string) => string
  doneSubtitle: string
  donePayment: {
    deposit: (paid: string, rest: string) => string
    full: (paid: string) => string
    buyPackage: (paid: string, left: number) => string
    usePackage: (left: number) => string
  }
  doneReminder: string
  seeAgenda: string
  bookAnother: string

  // ─── Agenda ───
  agendaTitle: string
  daysLabel: string
  appointmentsCount: (count: number) => string
  dayStats: { count: string; expected: string; paid: string; pending: string }
  withPackageCount: (count: number) => string
  lunch: string
  free: string
  blockAction: string
  freeSlot: (time: string) => string
  blocked: string
  blockedSlot: (time: string) => string
  now: string
  newBadge: string
  states: Record<BookingPaymentState, string>
  detailLabel: string
  pickAppointment: string
  detail: { when: string; price: string; paid: string; balance: string }
  reminderSent: string
  reminderScheduled: string
  methodLabel: string
  methods: Record<BookingMethod, string>
  chargeAndClose: (amount: string) => string
  markDone: string
  markNoShow: string
  cancel: string
  chargeOnDay: string
  doneNote: string
  noShowNote: (kept: string | null) => string
  chargedNotice: (amount: string, method: string) => string
  doneNotice: string
  cancelledNotice: (name: string) => string
  creditNote: (amount: string) => string
  sessionBackNote: string
  blockedNotice: (time: string) => string
  unblockedNotice: (time: string) => string

  // ─── Tu dinero ───
  moneyTitle: string
  moneySubtitle: string
  collectedToday: string
  paymentsCount: (count: number) => string
  includesDemo: string
  missingDemo: string
  goToBook: string
  last7: string
  vsPrevious: string
  pendingTitle: string
  pendingDetail: (count: number) => string
  paidAheadTitle: string
  paidAheadDetail: (packageCount: number) => string
  chartTitle: string
  chartAxis: string
  collected: string
  peak: string
  showTable: string
  showChart: string
  methodsTitle: string
  methodGroups: { online: string; cash: string; cardTransfer: string }
  servicesTitle: string
  bookingsCount: (count: number) => string
  noShowsNote: (count: number, kept: string) => string

  // ─── Paquetes y clientes ───
  packagesTitle: string
  packageSessions: (count: number) => string
  packageSavings: (amount: string) => string
  soldThisMonth: string
  sessionsToUse: string
  sellTitle: string
  sellPackage: string
  sellClient: string
  sellButton: (amount: string) => string
  soldNotice: (name: string, client: string, amount: string, method: string) => string
  clientsTitle: string
  clientsCount: (count: number) => string
  columns: { client: string; visits: string; spent: string; package: string; next: string }
  sessionsLeft: (count: number) => string
  noPackage: string
  noNext: string
  book: string
  bookFor: (name: string) => string
}
