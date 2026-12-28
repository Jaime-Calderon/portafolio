import type { Content } from '../types/index.ts'
import { demos } from './demos.ts'
import { sections } from './sections.ts'

/**
 * Todos los textos en español, armados en uno solo.
 * Edítalos libremente: los componentes leen todo de aquí. Si falta un texto, `npm run build`
 * marca error. Los comentarios TODO marcan lo que falta por completar.
 */
export const es: Content = { ...sections, demos }
