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
        'Everyone signs in with their own user and only sees what’s theirs, so your data stays protected. I don’t share your information or use it for anything else, and if you ever leave, you take a copy with you.',
    },
    {
      icon: 'hardware',
      title: 'Equipment for your business',
      badge: 'Optional',
      description:
        'If you need it, I get, install and set up the equipment: a receipt printer, cash drawer, barcode scanner, and tablets or screens for the kitchen and counter. It’s quoted separately, and you decide whether to buy it through me or on your own. I only install in the Mexico City metropolitan area.',
    },
  ],
  catalog: {
    title: 'Services by area',
    description: 'This is what you can pick when you get a quote. Open an area to see what it comes with and what you can add.',
    areas: {
      internal: {
        description: 'So your team knows what to do and where everything stands.',
        included: ['Tasks with an owner and a date, so nothing is left hanging.'],
      },
      admin: {
        description: 'To keep your business’s accounts clear.',
        included: ['What comes in and what goes out, in one place.'],
      },
      pos: {
        description: 'To check customers out quickly and keep a record of every sale.',
        included: ['You pick the products, take the payment and the sale is saved.'],
      },
      loyalty: {
        description: 'To get to know your customers and give them reasons to come back.',
        included: [
          'Each customer’s basic details.',
          'What each person has bought and when.',
          'They add up with every purchase and can be traded for rewards.',
        ],
      },
      agenda: {
        description: 'To organize your appointments without digging through messages.',
        included: ['What’s on each day and at what time, with no overlaps.'],
      },
      store: {
        description: 'To sell online, even when your shop is closed.',
        included: [
          'Your products with photo, price and description.',
          'Your customers gather everything they want in a single order.',
          'What was ordered and where each delivery stands.',
        ],
      },
      payments: {
        description: 'So your customers can pay online without you having to keep an eye on it.',
        included: [
          'They pay from their phone or computer.',
          'As soon as the payment goes through, you and your customer are notified.',
          'You give a customer their money back when needed.',
        ],
      },
    },
    extras: {
      meetings: 'Who was there, what was agreed and what each person has to do.',
      prototypes: 'What stage each product is at and what it’s missing.',
      inventory: 'What you have, how much is left and what moved.',
      gantt: 'Your projects on a timeline, to see what’s next and what’s running late.',
      whiteboard: 'A space to sketch ideas and arrange them as a team.',
      reports: 'Daily, weekly or monthly summaries, to see how you’re doing.',
      cashCut: 'How much was taken in during the shift and how much cash there should be.',
      reconciliation: 'Compares what the system says with what’s really there and points out the differences.',
      kitchen: 'Orders reach the kitchen right away, with no paper slips.',
      tables: 'Which ones are taken and how much each one has run up.',
      promotions: 'Offers for your customers, with a start and an end date.',
      birthday: 'A special reward on their day.',
      staffAvailability: 'Working hours and days off for each person on your team.',
      reminders: 'A heads-up before the appointment, so they don’t forget.',
      recurring: 'Charges that repeat on their own, like a monthly fee.',
    },
    platforms: {
      web: 'Opens in any browser, with nothing to install.',
      ios: 'For iPhone and iPad.',
      android: 'For Android phones and tablets.',
      ownDomain: 'Your own address on the internet, like yourbusiness.com.',
    },
    missing: 'Tell me when you get your quote and we’ll talk about it.',
  },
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
