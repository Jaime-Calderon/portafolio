import { useSyncExternalStore } from 'react'
import { quoteId } from '../content/index.ts'
import { subscribeToHash } from './hash.ts'

/**
 * Navegación de la página "Cotizar" con el hash de la URL (/#cotizar), igual que las demos:
 * el botón "atrás" regresa y se puede compartir el enlace directo.
 */

export const quoteHref = `#${quoteId}`

/** Si la página "Cotizar" está abierta según la URL. */
export function useQuoteRoute(): boolean {
  return useSyncExternalStore(subscribeToHash, () => window.location.hash === quoteHref)
}
