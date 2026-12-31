import { en } from './en/index.ts'
import { es } from './es/index.ts'
import type { Content, Language } from './types/index.ts'

export {
  catalogId,
  catalogTitleId,
  demoFeaturesSlug,
  demoIds,
  demoOrder,
  languageOptions,
  mainContentId,
  pageIds,
  pageTitleIds,
  sectionIds,
  site,
} from './site.ts'
export { pricedFocusOrder, pricing } from './pricing.ts'
export type * from './types/index.ts'
export { bookingDemoData, posDemoData } from './demo-data/index.ts'
export type { BookingSeedAppointment, PosPeriodData } from './demo-data/index.ts'

/** Diccionario de textos por idioma. */
export const dictionaries: Record<Language, Content> = { es, en }

/** Idioma que se usa si no hay preferencia guardada ni coincidencia con el navegador. */
export const DEFAULT_LANGUAGE: Language = 'es'

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && Object.hasOwn(dictionaries, value)
}
