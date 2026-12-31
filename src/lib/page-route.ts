import { useSyncExternalStore } from 'react'
import { catalogId, pageIds, sectionIds } from '../content/index.ts'
import { demoFromHash, demoHref } from './demo-route.ts'
import { subscribeToHash } from './hash.ts'

/**
 * Las siete páginas del sitio y su dirección, con el hash de la URL (/#cotizar…): funciona en
 * cualquier hosting estático, el botón "atrás" regresa y se puede compartir el enlace directo.
 */

export type Page = 'home' | 'included' | 'demos' | 'faq' | 'profile' | 'quote' | 'privacy'

/** A dónde lleva cada página en el menú y en los botones. "Demos" abre la primera. */
export const pageHref: Record<Page, string> = {
  home: `#${sectionIds.home}`,
  included: `#${pageIds.included}`,
  demos: demoHref('pos'),
  faq: `#${pageIds.faq}`,
  profile: `#${pageIds.profile}`,
  quote: `#${pageIds.quote}`,
  privacy: `#${pageIds.privacy}`,
}

/** Enlace directo a los servicios por área, que están dentro de "Qué incluye". */
export const catalogHref = `#${catalogId}`

/** Página que corresponde a un hash. Los de las secciones, y los que no existen, son de la principal. */
function pageFromHash(hash: string): Page {
  if (demoFromHash(hash)) return 'demos'
  if (hash === catalogHref) return 'included'
  const pages = ['included', 'faq', 'profile', 'quote', 'privacy'] as const
  return pages.find((page) => pageHref[page] === hash) ?? 'home'
}

/** Página que se está viendo, según la URL. */
export function usePage(): Page {
  return useSyncExternalStore(subscribeToHash, () => pageFromHash(window.location.hash))
}

/** Si el enlace pide "Qué incluye" desde los servicios por área. */
export function useIsCatalog(): boolean {
  return useSyncExternalStore(subscribeToHash, () => window.location.hash === catalogHref)
}
