import { site } from '../site.ts'
import type { DemosContent } from '../types/index.ts'
import { booking } from './booking.ts'
import { pos } from './pos.ts'
import { production } from './production.ts'
import { rewards } from './rewards.ts'

/**
 * Textos en inglés de la pantalla de demos interactivas: encabezado, selector de demos,
 * pestañas "Demo" y "Características", botones de los pasos e invitación final.
 * Los textos de cada demo están en su propio archivo (pos.ts, production.ts…).
 */
export const demos: DemosContent = {
  open: 'Demos',
  title: 'Interactive demos',
  description:
    'Quick versions of my projects, so you can see what they can do. Everything is made up: no company names or client data.',
  fakeData: 'Sample data',
  appsLabel: 'Choose a demo',
  stepsLabel: 'Demo features',
  prev: 'Previous',
  next: 'Next',
  nextApp: (name) => `Next: ${name}`,
  loading: 'Loading the demo…',
  viewsLabel: 'Demo view',
  views: { demo: 'Demo', features: 'Features' },
  whatLabel: 'What happens',
  whyLabel: 'Why it’s good',
  gainLabel: 'What your business gets',
  tryStep: 'Try it in the demo',
  cta: {
    title: 'Can you picture something like this in your business?',
    description:
      'We’ll talk over a video call about how you work, and I’ll send you a proposal with the features, the timeline and the price. I adapt it to your business, not the other way around.',
    contact: 'Let’s talk',
    tryDemo: 'Try the demo',
  },
  legal: (year) =>
    `© ${year} ${site.name}. These demos are simulations with made-up data, built for this site: they don’t include the code or the information of the real systems.`,
  locale: 'en-US',
  apps: { pos, production, booking, rewards },
}
