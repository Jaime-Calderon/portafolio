import {
  posDemoData,
  type CashMovementType,
  type PosMenuItem,
  type PosPaymentMethod,
  type PosPeriodData,
} from '../../../content/index.ts'

/**
 * Reglas y cálculos del punto de venta, sin nada de pantalla: mesas, propinas, billetes para el
 * cambio y cómo se suma lo que cobras en la demo a los números ficticios del turno.
 */

// ─── Mesas, propinas y formas de pago ───

export const TABLES = [1, 2, 3, 4, 5, 6]
export const TIP_OPTIONS = [0, 10, 15]
export const MAX_GUESTS = 12
/** Clave de la comanda de la demo en la cocina (las demás son `ticket-0`, `ticket-1`…). */
export const MY_TICKET = 'mine'

export const paymentMethods: readonly PosPaymentMethod[] = ['cash', 'card', 'transfer']

/** Un renglón de la cuenta: el platillo y cuántos van. */
export type OrderLine = PosMenuItem & { quantity: number }

/** Opciones de "recibido" en efectivo: redondeos a 50 y 100 y billetes grandes, mayores al total. */
export function cashOptions(total: number) {
  const candidates = [Math.ceil(total / 50) * 50, Math.ceil(total / 100) * 100, 200, 500, 1000]
  return [...new Set(candidates)]
    .filter((value) => value > total)
    .sort((a, b) => a - b)
    .slice(0, 3)
}

// ─── Lo cobrado en la demo ───

/** Lo que se cobra en la demo; se suma a los números ficticios de content/demo-data/pos.ts. */
export interface Recorded {
  /** Ventas sin propina. */
  sales: number
  tips: number
  checks: number
  guests: number
  /** Piezas por `id` del menú. */
  units: Readonly<Record<string, number>>
  /** Ventas (sin propina) por forma de pago. */
  methods: Readonly<Record<PosPaymentMethod, number>>
}

export const emptyRecorded: Recorded = {
  sales: 0,
  tips: 0,
  checks: 0,
  guests: 0,
  units: {},
  methods: { cash: 0, card: 0, transfer: 0 },
}

export interface CashMovement {
  type: CashMovementType
  amount: number
  /** Lo escribe quien usa la demo, por eso se guarda como texto. */
  concept: string
}

/** Eventos de la bitácora. El texto se arma al mostrarlos, así sigue el idioma activo. */
export type LogEvent =
  | { kind: 'sent'; table: number }
  | { kind: 'paid'; table: number; amount: number; method: PosPaymentMethod }
  | { kind: 'movement'; movement: CashMovement }
  | { kind: 'closed'; difference: number }

// ─── Estadísticas por periodo ───

export interface PeriodTotals {
  series: readonly { key: number; sales: number }[]
  sales: number
  orders: number
  guests: number
  tips: number
  pieces: Readonly<Record<string, number>>
  previous: PosPeriodData['previous']
  waiters: PosPeriodData['waiters']
}

/** Lo que se vendió de un platillo en el periodo. */
export interface ProductSales {
  id: string
  name: string
  pieces: number
  revenue: number
  /** Parte del total de piezas: 0.25 = 25 %. */
  share: number
}

/**
 * Suma lo cobrado en la demo a un periodo. Cae en el último tramo de la serie:
 * la hora en curso del turno, el día de hoy en la semana y la semana actual en el mes.
 */
export function withDemo(data: PosPeriodData, recorded: Recorded): PeriodTotals {
  const last = data.series.length - 1
  const series = data.series.map((point, index) =>
    index === last ? { ...point, sales: point.sales + recorded.sales } : point,
  )
  const pieces: Record<string, number> = { ...data.pieces }
  for (const [id, quantity] of Object.entries(recorded.units)) pieces[id] = (pieces[id] ?? 0) + quantity
  return {
    series,
    sales: series.reduce((sum, point) => sum + point.sales, 0),
    orders: data.orders + recorded.checks,
    guests: data.guests + recorded.guests,
    tips: data.tips + recorded.tips,
    pieces,
    previous: data.previous,
    waiters: data.waiters,
  }
}

// ─── Corte de caja ───

/** Un movimiento de efectivo con quién lo hizo. */
export type SignedMovement = CashMovement & { by: string }

export type ShiftCut = ReturnType<typeof shiftCut>

/**
 * Las cuentas del turno: ventas, efectivo que entró y salió, y cuánto debe haber en la caja.
 * Junta lo que ya traía el turno (`base`) con lo que se hizo en la demo (`movements`, a nombre de `you`).
 */
export function shiftCut(
  recorded: Recorded,
  movements: readonly CashMovement[],
  base: readonly SignedMovement[],
  you: string,
) {
  const { openingCash, shift, stats } = posDemoData
  const totals = withDemo(stats.shift, recorded)
  const methods: Record<PosPaymentMethod, number> = {
    cash: shift.methods.cash + recorded.methods.cash,
    card: shift.methods.card + recorded.methods.card,
    transfer: shift.methods.transfer + recorded.methods.transfer,
  }
  // Primero lo más reciente: lo de la demo y luego lo que ya traía el turno.
  const all: SignedMovement[] = [
    ...[...movements].reverse().map((movement) => ({ ...movement, by: you })),
    ...[...base].reverse(),
  ]
  const sumOf = (type: CashMovementType) =>
    all.filter((item) => item.type === type).reduce((sum, item) => sum + item.amount, 0)
  const cashIn = sumOf('in')
  const cashOut = sumOf('out')
  return {
    totals,
    methods,
    movements: all,
    cashIn,
    cashOut,
    netTotal: totals.sales - cashOut + cashIn,
    /** Lo que debe haber en la caja. */
    expected: openingCash + methods.cash + cashIn - cashOut,
    averageTicket: Math.round(totals.sales / totals.orders),
    perGuest: Math.round(totals.sales / totals.guests),
  }
}
