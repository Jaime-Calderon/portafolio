import type { DemosContent } from './demos.ts'
import type { FaqContent } from './faq.ts'
import type { IncludedContent } from './included.ts'
import type { PrivacyContent } from './privacy.ts'
import type { QuoteContent } from './quote.ts'
import type { SiteSections } from './site.ts'

/**
 * Forma que deben tener los textos de cada idioma (carpetas es/ y en/).
 * Si agregas un campo, TypeScript te pide llenarlo en ambos idiomas.
 *
 *   site.ts         menú y página principal
 *   included.ts     página "Qué incluye"
 *   faq.ts          página de preguntas frecuentes
 *   quote.ts        página "Cotizar"
 *   privacy.ts      aviso de privacidad
 *   demos.ts        página de demos y lo común de todas las demos
 *   pos.ts …        lo propio de cada demo
 */

export type * from './booking.ts'
export type * from './demos.ts'
export type * from './faq.ts'
export type * from './included.ts'
export type * from './pos.ts'
export type * from './privacy.ts'
export type * from './production.ts'
export type * from './quote.ts'
export type * from './rewards.ts'
export type * from './site.ts'

/** Todos los textos de un idioma: el menú, la página principal y las otras cinco páginas. */
export interface Content extends SiteSections {
  included: IncludedContent
  demos: DemosContent
  faq: FaqContent
  quote: QuoteContent
  privacy: PrivacyContent
}
