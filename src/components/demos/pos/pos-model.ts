import type { CashMovementType, PosPaymentMethod, PosPeriodData } from '../../../content/index.ts'

export const paymentMethods: readonly PosPaymentMethod[] = ['cash', 'card', 'transfer']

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
