import type { PageTeaserText } from './site.ts'

/** Forma de los textos de la página de preguntas frecuentes. */

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqContent {
  /** Nombre en el menú. */
  open: string
  teaser: PageTeaserText
  title: string
  description: string
  /** Recibe la mensualidad de pricing.ts, ya con formato. */
  items: (monthly: string) => readonly FaqItem[]
  /** Va antes de los botones del final. */
  more: string
}
