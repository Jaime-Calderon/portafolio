import type { PosPaymentMethod, PosStatsPeriod } from './types.ts'

/*
 * Números ficticios de las demos. No se traducen, por eso viven aquí y no en es.ts / en.ts
 * (allá están los nombres: platillos por su `id`, meseros por su posición).
 * Están cuadrados entre sí: si cambias uno, revisa que las sumas sigan coincidiendo.
 */

/** Un periodo de las estadísticas del punto de venta. */
export interface PosPeriodData {
  /** Ventas por hora (turno), por día de lunes a domingo (semana) o por semana (mes). */
  series: readonly { key: number; sales: number }[]
  orders: number
  guests: number
  tips: number
  /** El periodo anterior, para las comparaciones. */
  previous: { sales: number; orders: number; guests: number; tips: number }
  /** Piezas vendidas por platillo (por su `id` del menú). */
  pieces: Readonly<Record<string, number>>
  /** Ventas y cuentas de cada mesero; suman lo mismo que `series` y `orders`. */
  waiters: readonly { sales: number; checks: number }[]
}

export interface PosDemoData {
  openingCash: number
  /** Lo que ya llevaba el turno abierto, además de lo que está en `stats.shift`. */
  shift: {
    cancelled: number
    discounts: number
    /** Ventas del turno por forma de pago; suman lo mismo que `stats.shift.series`. */
    methods: Record<PosPaymentMethod, number>
  }
  stats: Record<PosStatsPeriod, PosPeriodData>
}

export const posDemoData: PosDemoData = {
  openingCash: 1000,
  shift: {
    cancelled: 2,
    discounts: 260,
    methods: { cash: 5230, card: 7940, transfer: 1680 },
  },
  stats: {
    // De 13:00 a 21:00. La hora en curso empieza vacía: ahí cae lo que cobres en la demo.
    shift: {
      series: [
        { key: 13, sales: 820 },
        { key: 14, sales: 2450 },
        { key: 15, sales: 3120 },
        { key: 16, sales: 1480 },
        { key: 17, sales: 960 },
        { key: 18, sales: 1340 },
        { key: 19, sales: 2210 },
        { key: 20, sales: 2470 },
        { key: 21, sales: 0 },
      ],
      orders: 41,
      guests: 118,
      tips: 1520,
      previous: { sales: 13900, orders: 40, guests: 121, tips: 1410 },
      pieces: {
        tacos: 72,
        enchiladas: 30,
        pozole: 18,
        horchata: 49,
        limonada: 31,
        cafe: 16,
        flan: 9,
        churros: 13,
        pastel: 2,
      },
      waiters: [
        { sales: 6120, checks: 17 },
        { sales: 5030, checks: 14 },
        { sales: 3700, checks: 10 },
      ],
    },
    // Lunes a domingo.
    week: {
      series: [
        { key: 0, sales: 9800 },
        { key: 1, sales: 8450 },
        { key: 2, sales: 10200 },
        { key: 3, sales: 11900 },
        { key: 4, sales: 16300 },
        { key: 5, sales: 21700 },
        { key: 6, sales: 18600 },
      ],
      orders: 268,
      guests: 790,
      tips: 9850,
      previous: { sales: 89400, orders: 255, guests: 760, tips: 9100 },
      pieces: {
        tacos: 468,
        enchiladas: 190,
        pozole: 131,
        horchata: 322,
        limonada: 205,
        cafe: 98,
        flan: 61,
        churros: 88,
        pastel: 17,
      },
      waiters: [
        { sales: 39800, checks: 110 },
        { sales: 33450, checks: 92 },
        { sales: 23700, checks: 66 },
      ],
    },
    // Semanas 1 a 4.
    month: {
      series: [
        { key: 1, sales: 88300 },
        { key: 2, sales: 91750 },
        { key: 3, sales: 85900 },
        { key: 4, sales: 96950 },
      ],
      orders: 1012,
      guests: 3010,
      tips: 38900,
      previous: { sales: 341200, orders: 985, guests: 2950, tips: 36400 },
      pieces: {
        tacos: 1790,
        enchiladas: 742,
        pozole: 506,
        horchata: 1233,
        limonada: 801,
        cafe: 377,
        flan: 240,
        churros: 344,
        pastel: 66,
      },
      waiters: [
        { sales: 148300, checks: 414 },
        { sales: 125400, checks: 349 },
        { sales: 89200, checks: 249 },
      ],
    },
  },
}
