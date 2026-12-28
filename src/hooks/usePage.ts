import { useDemoRoute } from '../lib/demo-route.ts'
import { useQuoteRoute } from '../lib/quote-route.ts'

/** Las páginas del sitio: la principal con sus secciones, las demos y "Cotizar". */
export type Page = 'home' | 'demos' | 'quote'

/** Página que se está viendo, según la URL. */
export function usePage(): Page {
  const demo = useDemoRoute()
  const isQuote = useQuoteRoute()
  if (isQuote) return 'quote'
  return demo ? 'demos' : 'home'
}
