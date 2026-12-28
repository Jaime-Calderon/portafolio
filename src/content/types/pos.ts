import type { DemoAppContent } from './demos.ts'

/** Forma de los textos de la demo "Punto de venta". Cada bloque es una pantalla o una parte de ella. */

export interface PosMenuItem {
  /** Identificador fijo: debe ser igual en todos los idiomas. */
  id: string
  name: string
  price: number
}

/** Formas de pago del punto de venta. */
export type PosPaymentMethod = 'cash' | 'card' | 'transfer'

/** Periodos de las estadísticas del punto de venta (los números están en demo-data/pos.ts). */
export type PosStatsPeriod = 'shift' | 'week' | 'month'

export type CashMovementType = 'in' | 'out'

export interface PosDemoContent extends DemoAppContent {
  // ─── Mesas y pedido ───
  tablesLabel: string
  tableName: (table: number) => string
  free: string
  busy: string
  categoriesLabel: string
  categories: readonly { name: string; items: readonly PosMenuItem[] }[]
  lineItem: (quantity: number, item: string) => string
  checkTitle: string
  emptyCheck: string
  removeOne: (item: string) => string
  guestsLabel: string
  addGuest: string
  removeGuest: string
  subtotal: string
  total: string
  sendToKitchen: string
  inKitchen: string
  paidBadge: string
  newCheck: string

  // ─── Cocina ───
  kitchenTitle: string
  justNow: string
  minutesAgo: (minutes: number) => string
  markReady: string
  ready: string
  notSent: string
  sendNow: string
  /** Comandas de otras mesas; los platillos se refieren por su `id` del menú. */
  otherTickets: readonly {
    table: number
    minutes: number
    items: readonly { id: string; quantity: number }[]
  }[]

  // ─── Cobro ───
  paymentMethod: string
  methods: Record<PosPaymentMethod, string>
  tip: string
  tipOption: (percent: number) => string
  received: string
  exact: string
  changeDue: (amount: string) => string
  charge: (amount: string) => string
  goToOrder: string
  paidTitle: string
  paidDetail: (amount: string, method: string) => string
  viewShiftCut: string

  // ─── Corte de caja (como el de Finanzas: se calcula en vivo y se congela al cerrar el turno) ───
  shiftOpen: string
  shiftClosed: string
  live: string
  /** Hora de apertura ya escrita como se lee en el idioma (13:00, 1:00 PM). */
  openingTime: string
  openedBy: string
  openedAt: (time: string, person: string, cash: string) => string
  netTotal: string
  netTotalDetail: (sales: string, outs: string, ins: string) => string
  sales: string
  ordersPaid: string
  cancelled: (count: number) => string
  averageTicket: string
  tips: string
  guests: string
  perGuest: (amount: string) => string
  discounts: string
  byMethod: string
  drawerTitle: string
  openingCash: string
  cashSales: string
  cashIn: string
  cashOut: string
  expectedCash: string
  countedCash: string
  countPlaceholder: string
  countForMe: string
  difference: string
  balanced: string
  over: (amount: string) => string
  short: (amount: string) => string
  movementsTitle: string
  movementTypes: Record<CashMovementType, string>
  amountLabel: string
  conceptLabel: string
  conceptPlaceholder: string
  addMovement: string
  /** Movimientos que ya tenía el turno. */
  baseMovements: readonly { type: CashMovementType; amount: number; concept: string; by: string }[]
  you: string
  logTitle: string
  /** Bitácora que ya tenía el turno (lo que haces en la demo se agrega arriba). */
  baseLog: readonly { time: string; text: string }[]
  logSent: (table: string) => string
  logPaid: (table: string, amount: string, method: string) => string
  logMovement: (type: string, amount: string, concept: string) => string
  logClosed: (difference: string) => string
  closeShift: string
  closeNeedsCount: string
  reopenShift: string
  whatsappTitle: string
  whatsappHeader: string
  whatsappOrders: (paid: number, cancelled: number, ticket: string) => string

  // ─── Estadísticas ───
  periodsLabel: string
  periods: Record<PosStatsPeriod, { label: string; previous: string; chartTitle: string; axis: string }>
  hourLabel: (hour: number) => string
  /** Lunes a domingo, abreviados. */
  weekdays: readonly string[]
  weekLabel: (week: number) => string
  showTable: string
  showChart: string
  peak: string
  includesDemo: string
  missingDemo: string
  goToPayment: string
  productsTitle: string
  productColumns: { product: string; pieces: string; revenue: string; share: string }
  sortBy: string
  sortOptions: { pieces: string; revenue: string }
  waitersTitle: string
  waiterName: (index: number) => string
  checksCount: (count: string) => string
  insightsTitle: string
  /** Recibe la hora (turno), el día de 0 = lunes a 6 = domingo (semana) o la semana (mes). */
  insightPeak: Record<PosStatsPeriod, (key: number, amount: string) => string>
  insightStar: (name: string, share: string) => string
  insightEarner: (name: string, amount: string) => string
  insightStarEarner: (name: string, amount: string) => string
  insightLow: (name: string, pieces: string) => string
  pdfTitle: string
  pdfOptions: readonly string[]
  pdfNote: string
}
