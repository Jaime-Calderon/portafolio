import type { BookingDemoContent } from './booking.ts'
import type { PosDemoContent } from './pos.ts'
import type { ProductionDemoContent } from './production.ts'
import type { RewardsDemoContent } from './rewards.ts'

/**
 * Forma de los textos de la pantalla de demos y de lo que comparten todas las demos.
 * Los campos propios de cada demo están en pos.ts, production.ts, booking.ts y rewards.ts.
 */

// ─── Lo común de las demos ───

/** Demos interactivas de los proyectos: versiones rápidas con datos ficticios. */
export type DemoId = 'pos' | 'production' | 'booking' | 'rewards'

/** Pestañas de cada demo: la app simulada o sus características explicadas. */
export type DemoView = 'demo' | 'features'

export interface DemoStep {
  title: string
  description: string
  /** Qué puede hacer quien visita en la pantalla de este paso. */
  hint: string
  /** Pestaña "Características": lo que pasa en esta pantalla… */
  what: string
  /** …por qué está bueno… */
  why: string
  /** …y qué gana un negocio que lo usa. */
  gain: string
}

/** Presentación de una app en la pestaña "Características". */
export interface DemoFeaturesContent {
  /** Para quién es, p. ej. "Para restaurantes, cafeterías y bares". */
  audience: string
  headline: string
  summary: string
  /** Frases cortas que se muestran como etiquetas. */
  highlights: readonly string[]
}

/** Lo que comparten todas las demos: nombre, presentación y pasos. */
export interface DemoAppContent {
  /** Nombre en el selector de demos. */
  tab: string
  /** Título de la ventana (en la demo de celular, el nombre de la app). */
  windowTitle: string
  features: DemoFeaturesContent
  steps: readonly DemoStep[]
}

// ─── Pantalla de demos ───

/** Pantalla de demos interactivas (se abre desde las tarjetas de proyectos). */
export interface DemosContent {
  /** Enlace del menú que abre la página. */
  open: string
  title: string
  description: string
  fakeData: string
  /** Aviso antes de elegir una demo, con el enlace a "Cotizar". */
  intro: { title: string; description: string; cta: string }
  /** Frase sobre el selector de demos. */
  pickTitle: string
  appsLabel: string
  stepsLabel: string
  prev: string
  next: string
  nextApp: (name: string) => string
  loading: string
  /** Pestañas "Demo" y "Características" de cada app. */
  viewsLabel: string
  views: Record<DemoView, string>
  whatLabel: string
  whyLabel: string
  gainLabel: string
  tryStep: string
  /** Invitación al final de las características. */
  cta: { title: string; description: string; contact: string; tryDemo: string }
  /** Pie de la pantalla de demos; recibe el año actual. */
  legal: (year: number) => string
  /** Formato de números y precios, p. ej. 'es-MX'. */
  locale: string
  apps: {
    pos: PosDemoContent
    production: ProductionDemoContent
    booking: BookingDemoContent
    rewards: RewardsDemoContent
  }
}
