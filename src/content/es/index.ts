import type { Content } from '../types/index.ts'
import { demos } from './demos.ts'
import { faq } from './faq.ts'
import { included } from './included.ts'
import { privacy } from './privacy.ts'
import { quote } from './quote.ts'
import { sections } from './sections.ts'

/**
 * Todos los textos en español, armados en uno solo.
 * Los componentes leen todo de aquí; si falta un texto, `npm run build` marca error.
 */
export const es: Content = { ...sections, included, demos, faq, quote, privacy }
