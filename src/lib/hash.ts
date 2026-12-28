/**
 * Avisa cuando cambia el hash de la URL. Un solo aviso para todos: así el menú y las páginas
 * cambian al mismo tiempo, y no una parte antes que otra.
 */

const listeners = new Set<() => void>()

window.addEventListener('hashchange', () => {
  for (const listener of listeners) listener()
})

export function subscribeToHash(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
