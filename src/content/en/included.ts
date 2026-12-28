import type { IncludedContent } from '../types/index.ts'

/** Textos en inglés de la página "Qué incluye" y de su resumen en la principal. */
export const included: IncludedContent = {
  open: 'What’s included',
  teaser: {
    eyebrow: 'What’s included',
    title: 'You keep running your business. I’ll handle the switch.',
    description:
      'We build on what you already use, you try it halfway through, I train your team, and for a month after delivery I answer questions and fix errors.',
    cta: 'See what’s included',
  },
  eyebrow: 'What’s included',
  title: 'You keep running your business. I’ll handle the switch.',
  description: 'You don’t have to start from scratch: we build on what you already use.',
  cards: [
    {
      icon: 'transfer',
      title: 'Bring what you already have',
      badge: 'Optional',
      description:
        'Is everything in a notebook, in Excel or in another system? I can move it to the new one, and we’ll check it together before you start using it. The cost depends on what shape it’s in.',
    },
    {
      icon: 'preview',
      title: 'You see it before it’s finished',
      description:
        'Halfway through, I show you a test version so you can use it and tell me what to adjust.',
    },
    {
      icon: 'training',
      title: 'Your team learns to use it',
      description: 'I train you and everyone who is going to use it.',
    },
    {
      icon: 'support',
      title: 'You’re not on your own',
      description: 'For a month after delivery, I answer questions and fix errors.',
    },
    {
      icon: 'privacy',
      title: 'Your information is yours',
      description:
        'I don’t share it or use it for anything else. If you ever leave, you take a copy with you.',
    },
  ],
  workflow: {
    title: 'How we work',
    stepLabel: 'Step',
    steps: [
      {
        icon: 'quote',
        title: 'Get a quote',
        description: 'Build your project on this site and see a price range, or just email me.',
      },
      {
        icon: 'call',
        title: 'Video call',
        description:
          'We work out the details, in as many calls as it takes until it’s clear what you want.',
      },
      {
        icon: 'proposal',
        title: 'Proposal and contract',
        description:
          'We put the features, the timeline and the final price in writing. I start once you’ve paid 50% up front.',
      },
      {
        icon: 'build',
        title: 'Development with a midpoint review',
        description:
          'I build your project, and halfway through you review it so we can adjust in time.',
      },
      {
        icon: 'delivery',
        title: 'Delivery and training',
        description:
          'You pay the remaining 50%, I hand everything over up and running, and I show you how to use it.',
      },
    ],
  },
  doubts: 'Still have questions?',
  faqLink: 'See the FAQ',
}
