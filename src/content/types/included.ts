import type { PricedFocus, QuoteExtra, QuotePlatform } from './quote.ts'
import type { PageTeaserText, SectionHeading } from './site.ts'

/** Forma de los textos de la página "Qué incluye". */

export type IncludedIcon = 'transfer' | 'preview' | 'training' | 'support' | 'privacy' | 'hardware'
export type WorkStepIcon = 'quote' | 'call' | 'proposal' | 'build' | 'delivery'

export interface IncludedCard {
  icon: IncludedIcon
  title: string
  description: string
  /** Etiqueta corta, p. ej. "Opcional". */
  badge?: string
}

export interface WorkStep {
  /** 'quote' es el paso que lleva a "Cotizar"; ahí adentro no se repite. */
  icon: WorkStepIcon
  title: string
  description: string
}

/** Descripciones de los servicios. Sus nombres son los de "Cotizar" (quote.ts). */
export interface CatalogContent {
  title: string
  description: string
  /** `included` va en el mismo orden que `functions.included` de quote.ts. */
  areas: Record<PricedFocus, { description: string; included: readonly string[] }>
  extras: Record<QuoteExtra, string>
  platforms: Record<QuotePlatform | 'ownDomain', string>
  /** Qué hacer si falta lo que busca, antes del botón a "Cotizar". */
  missing: string
}

export interface IncludedContent extends SectionHeading {
  /** Nombre en el menú. */
  open: string
  teaser: PageTeaserText
  cards: readonly IncludedCard[]
  catalog: CatalogContent
  /** Línea de tiempo: de cotizar a la entrega. */
  workflow: { title: string; stepLabel: string; steps: readonly WorkStep[] }
  /** Lo que va antes del enlace a las preguntas frecuentes, y el enlace. */
  doubts: string
  faqLink: string
}
