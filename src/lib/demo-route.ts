import { useSyncExternalStore } from 'react'
import { demoIds, demoOrder, sectionIds } from '../content/index.ts'
import type { DemoId } from '../content/index.ts'

/**
 * Navegación de la pantalla de demos con el hash de la URL (/#demo-punto-de-venta…):
 * funciona en cualquier hosting estático, el botón "atrás" la cierra y se puede compartir
 * el enlace directo a una demo.
 */

/** Demo que corresponde a un hash, o null si el hash no es de una demo. */
export function demoFromHash(hash: string): DemoId | null {
  const slug = hash.replace(/^#/, '')
  return demoOrder.find((id) => demoIds[id] === slug) ?? null
}

export function demoHref(id: DemoId): string {
  return `#${demoIds[id]}`
}

// ¿Se entró a la demo desde el sitio? Si sí, "Volver" usa el historial y regresa al mismo
// punto de la página; si se llegó con un enlace directo, lleva a la sección de proyectos.
let openedFromSite = false

window.addEventListener('hashchange', (event) => {
  const isDemo = demoFromHash(new URL(event.newURL).hash) !== null
  const wasDemo = demoFromHash(new URL(event.oldURL).hash) !== null
  if (isDemo && !wasDemo) openedFromSite = true
  if (!isDemo) openedFromSite = false
})

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function getSnapshot(): DemoId | null {
  return demoFromHash(window.location.hash)
}

/** Demo abierta según la URL, o null si se está viendo el sitio. */
export function useDemoRoute(): DemoId | null {
  return useSyncExternalStore(subscribe, getSnapshot)
}

/** Cambia de demo sin agregar pasos al historial (así "atrás" sale de las demos). */
export function switchDemo(id: DemoId) {
  window.location.replace(demoHref(id))
}

export function closeDemo() {
  if (openedFromSite) {
    window.history.back()
  } else {
    window.location.replace(`#${sectionIds.projects}`)
  }
}
