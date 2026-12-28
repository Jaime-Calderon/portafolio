import { useSyncExternalStore } from 'react'
import { demoFeaturesSlug, demoIds, demoOrder, sectionIds } from '../content/index.ts'
import type { DemoId, DemoView } from '../content/index.ts'

/**
 * Navegación de la pantalla de demos con el hash de la URL (/#demo-punto-de-venta…):
 * funciona en cualquier hosting estático, el botón "atrás" la cierra y se puede compartir
 * el enlace directo a una demo o a sus características (/#demo-punto-de-venta/caracteristicas).
 */

const featuresSuffix = `/${demoFeaturesSlug}`

/** El ancla de la demo, sin la pestaña de características. */
function demoSlug(hash: string) {
  const slug = hash.replace(/^#/, '')
  return slug.endsWith(featuresSuffix) ? slug.slice(0, -featuresSuffix.length) : slug
}

/** Demo que corresponde a un hash, o null si el hash no es de una demo. */
export function demoFromHash(hash: string): DemoId | null {
  const slug = demoSlug(hash)
  return demoOrder.find((id) => demoIds[id] === slug) ?? null
}

/** Pestaña que pide el hash: la demo o sus características. */
export function viewFromHash(hash: string): DemoView {
  return demoFromHash(hash) !== null && hash.endsWith(featuresSuffix) ? 'features' : 'demo'
}

export function demoHref(id: DemoId, view: DemoView = 'demo'): string {
  return `#${demoIds[id]}${view === 'features' ? featuresSuffix : ''}`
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

function getViewSnapshot(): DemoView {
  return viewFromHash(window.location.hash)
}

/** Demo abierta según la URL, o null si se está viendo el sitio. */
export function useDemoRoute(): DemoId | null {
  return useSyncExternalStore(subscribe, getSnapshot)
}

/** Pestaña abierta de la demo según la URL. */
export function useDemoView(): DemoView {
  return useSyncExternalStore(subscribe, getViewSnapshot)
}

/**
 * Cambia de demo sin agregar pasos al historial (así "atrás" sale de las demos).
 * Conserva la pestaña: si estabas en características, abre las de la otra app.
 */
export function switchDemo(id: DemoId, view: DemoView = viewFromHash(window.location.hash)) {
  window.location.replace(demoHref(id, view))
}

/** Cambia entre la demo y sus características, también sin agregar pasos al historial. */
export function showDemoView(view: DemoView) {
  const id = demoFromHash(window.location.hash)
  if (id) window.location.replace(demoHref(id, view))
}

export function closeDemo() {
  if (openedFromSite) {
    window.history.back()
  } else {
    window.location.replace(`#${sectionIds.projects}`)
  }
}
