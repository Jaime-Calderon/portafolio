/**
 * Avisa cuando cambia el hash de la URL. Un solo aviso para todos: así el menú y las páginas
 * cambian al mismo tiempo, y no una parte antes que otra.
 */

const listeners = new Set<() => void>()
let returned = false

/** Marca cada paso del historial al verlo: si ya tenía la marca, se llegó con "atrás" o "adelante". */
function markEntry() {
  returned = window.history.state?.seen === true
  if (!returned) window.history.replaceState({ seen: true }, '')
}

markEntry()
window.addEventListener('hashchange', () => {
  markEntry()
  for (const listener of listeners) listener()
})

/** Si a lo que se está viendo se llegó con "atrás" o "adelante", y no con un enlace. */
export const hasReturned = () => returned

export function subscribeToHash(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
