import { site } from '../site.ts'
import type { DemosContent } from '../types/index.ts'
import { booking } from './booking.ts'
import { pos } from './pos.ts'
import { production } from './production.ts'
import { rewards } from './rewards.ts'

/**
 * Textos en español de la pantalla de demos interactivas: encabezado, selector de demos,
 * pestañas "Demo" y "Características", botones de los pasos e invitación final.
 * Los textos de cada demo están en su propio archivo (pos.ts, production.ts…).
 */
export const demos: DemosContent = {
  open: 'Demos',
  title: 'Demos interactivas',
  description: 'Versiones rápidas de mis proyectos para que veas lo que pueden hacer.',
  fakeData: 'Datos ficticios',
  intro: {
    title: 'Lo primero que debes saber: no hay límite',
    description:
      'Estas demos son para que te des una idea. Lo que de verdad importa es tu negocio: qué te cuesta trabajo, qué te gustaría automatizar o qué necesidad quieres resolver. Desde un lector de códigos de barras hasta un sistema completo, lo armo a tu medida.',
    cta: 'Cuéntame qué necesitas',
  },
  pickTitle: 'Explora algunas propuestas que ya he trabajado:',
  appsLabel: 'Elige una demo',
  stepsLabel: 'Funciones de la demo',
  prev: 'Anterior',
  next: 'Siguiente',
  nextApp: (name) => `Siguiente: ${name}`,
  loading: 'Cargando la demo…',
  viewsLabel: 'Vista de la demo',
  views: { demo: 'Demo', features: 'Características' },
  whatLabel: 'Lo que pasa',
  whyLabel: 'Por qué está bueno',
  gainLabel: 'Lo que gana tu negocio',
  tryStep: 'Probarlo en la demo',
  cta: {
    title: '¿Te imaginas algo así en tu negocio?',
    description:
      'Platicamos por videollamada sobre cómo trabajas y te mando una propuesta con las funciones, el tiempo y el precio. Lo adapto a tu negocio, no al revés.',
    contact: 'Platiquemos',
    tryDemo: 'Probar la demo',
  },
  legal: (year) =>
    `© ${year} ${site.name}. Las demos son simulaciones con datos ficticios, hechas para este sitio: no incluyen el código ni la información de los sistemas reales.`,
  locale: 'es-MX',
  apps: { pos, production, booking, rewards },
}
