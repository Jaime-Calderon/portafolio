/** Al desplegar algo se cierra lo de arriba y todo sube: cuida que lo que se tocó siga a la vista. */
export const keepInView = (element: HTMLElement) =>
  requestAnimationFrame(() => element.scrollIntoView({ block: 'nearest' }))
