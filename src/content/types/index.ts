import type { DemosContent } from './demos.ts'
import type { QuoteContent } from './quote.ts'
import type { SiteSections } from './site.ts'

/**
 * Forma que deben tener los textos de cada idioma (carpetas es/ y en/).
 * Si agregas un campo, TypeScript te pide llenarlo en ambos idiomas.
 *
 *   site.ts         secciones del sitio
 *   quote.ts        página "Cotizar"
 *   demos.ts        pantalla de demos y lo común de todas las demos
 *   pos.ts …        lo propio de cada demo
 */

export type * from './booking.ts'
export type * from './demos.ts'
export type * from './pos.ts'
export type * from './production.ts'
export type * from './quote.ts'
export type * from './rewards.ts'
export type * from './site.ts'

/** Todos los textos de un idioma: las secciones del sitio, la página "Cotizar" y la pantalla de demos. */
export interface Content extends SiteSections {
  quote: QuoteContent
  demos: DemosContent
}
