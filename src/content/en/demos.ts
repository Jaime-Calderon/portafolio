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
  description: 'Quick versions of my projects, so you can see what they can do.',
  fakeData: 'Sample data',
  intro: {
    title: 'The first thing to know: there’s no limit',
    description:
      'These demos are here to give you ideas. What really matters is your business: what’s hard for you, what you’d like to automate or what need you want to solve. From a barcode scanner to a full system, I build it around you.',
    cta: 'Tell me what you need',
  },
  pickTitle: 'Explore some proposals I’ve already worked on:',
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
