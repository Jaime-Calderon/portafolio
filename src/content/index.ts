import { en } from './en.ts'
import { es } from './es.ts'
import type { Content, Language } from './types.ts'

export {
  demoFeaturesSlug,
  demoIds,
  demoOrder,
  languageOptions,
  mainContentId,
  navOrder,
  sectionIds,
  site,
} from './site.ts'
export type * from './types.ts'
export { bookingDemoData, posDemoData } from './demo-data.ts'
export type { BookingSeedAppointment, PosPeriodData } from './demo-data.ts'

/** Diccionario de textos por idioma. */
export const dictionaries: Record<Language, Content> = { es, en }

/** Idioma que se usa si no hay preferencia guardada ni coincidencia con el navegador. */
export const DEFAULT_LANGUAGE: Language = 'es'

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && Object.hasOwn(dictionaries, value)
}
