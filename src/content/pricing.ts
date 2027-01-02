import type { DataSource, ExtraSize, PricedFocus, QuoteExtra } from './types/index.ts'

/**
 * Precios de la página "Cotizar", en pesos (MXN). Aquí solo hay números: los nombres están
 * en es/quote.ts y en/quote.ts, y el cálculo en pages/quote/quote-model.ts.
 */

interface FocusPrice {
  /** Precio mínimo del enfoque, con lo que ya incluye. */
  min: number
  extras: readonly { id: QuoteExtra; size: ExtraSize }[]
}

interface Pricing {
  factor: number
  access: Record<'owner' | 'employees' | 'clients', number>
  platforms: Record<'web' | 'ownDomain' | 'firstApp' | 'secondApp', number>
  sizes: Record<ExtraSize, number>
  focuses: Record<PricedFocus, FocusPrice>
  /** Pasar la información que ya tiene; null = por cotizar. */
  dataTransfer: Record<DataSource, number | null>
  sheetRows: number
  rangeSpread: number
  step: number
  /** Lo más que se ve en pantalla; cuando el máximo llega aquí, el rango cambia a "Desde". */
  shownLimit: number
  pricePerWeek: number
  /** Lo más que puede decir cada punta del tiempo en pantalla, en semanas. */
  shownWeeks: { min: number; max: number }
  monthly: number
}

/** Orden de los enfoques en "Cotizar" y en los servicios por área. */
export const pricedFocusOrder: readonly PricedFocus[] = [
  'internal',
  'admin',
  'pos',
  'loyalty',
  'agenda',
  'store',
  'payments',
]

export const pricing: Pricing = {
  // Multiplica toda la suma: súbelo o bájalo para mover todos los precios a la vez.
  factor: 1,

  // No se acumulan: si la usan clientes, solo cuenta el precio de clientes.
  access: { owner: 0, employees: 1000, clients: 2500 },
  platforms: { web: 1500, ownDomain: 1000, firstApp: 5000, secondApp: 3000 },
  sizes: { small: 500, medium: 1000, large: 3000 },

  focuses: {
    internal: {
      min: 2000,
      extras: [
        { id: 'meetings', size: 'medium' },
        { id: 'prototypes', size: 'medium' },
        { id: 'inventory', size: 'large' },
        { id: 'gantt', size: 'large' },
        { id: 'whiteboard', size: 'large' },
      ],
    },
    admin: {
      min: 2000,
      extras: [
        { id: 'reports', size: 'medium' },
        { id: 'cashCut', size: 'medium' },
        { id: 'reconciliation', size: 'large' },
      ],
    },
    pos: {
      min: 4000,
      extras: [
        { id: 'kitchen', size: 'medium' },
        { id: 'tables', size: 'medium' },
      ],
    },
    loyalty: {
      min: 1500,
      extras: [
        { id: 'promotions', size: 'small' },
        { id: 'birthday', size: 'small' },
      ],
    },
    agenda: {
      min: 2000,
      extras: [
        { id: 'staffAvailability', size: 'medium' },
        { id: 'reminders', size: 'medium' },
      ],
    },
    store: { min: 3000, extras: [] },
    payments: { min: 2000, extras: [{ id: 'recurring', size: 'large' }] },
  },

  // Excel tiene precio fijo hasta `sheetRows` filas ordenadas. Lo demás se revisa antes de cotizarlo.
  dataTransfer: { sheets: 1000, system: null, paper: null, other: null },
  sheetRows: 1000,

  // El rango va de la suma a la suma × 1.3, redondeado a 500.
  rangeSpread: 1.3,
  step: 500,

  // Tope de lo que ve el cliente: cuando el máximo llega aquí, ve "Desde" y el mínimo, que tampoco pasa
  // del tope. El cálculo real llega solo en el mensaje.
  shownLimit: 12500,

  // El tiempo sale del precio: una semana de trabajo por cada $2,500. Súbelo si trabajas más rápido.
  pricePerWeek: 2500,

  // Tope del tiempo que ve el cliente: 12 semanas, o sea 3 meses. Las semanas reales llegan solo en el mensaje.
  shownWeeks: { min: 9, max: 12 },

  // Recomendada si la usan clientes o hay alguna app. Va aparte: no se suma al rango.
  monthly: 1000,
}
