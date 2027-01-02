import type { FaqContent } from '../types/index.ts'

/** Textos en inglés de las preguntas frecuentes y de su invitación en la principal. */
export const faq: FaqContent = {
  open: 'FAQ',
  teaser: {
    eyebrow: 'Frequently asked questions',
    title: 'Have questions?',
    description: 'Here are the most common answers about changes, payments, support and other costs.',
    cta: 'See the FAQ',
  },
  title: 'Frequently asked questions',
  description: 'Open a question to see the answer. If yours isn’t here, email me.',
  items: (monthly) => [
    {
      question: 'What if I think of another feature?',
      answer:
        'No problem. If we haven’t signed yet, we add it to the proposal. If I’ve already started, I tell you what it costs and how much time it adds, and you decide. I don’t do or charge anything extra without your approval.',
    },
    {
      question: 'How late can I ask for changes?',
      answer:
        'Before the contract, as many as you like. At the midpoint review we adjust what we already agreed on. A feature that isn’t in the proposal is quoted separately.',
    },
    {
      question: 'What does the month after delivery include?',
      answer:
        'Training, questions and fixes for my own errors: if something we agreed on doesn’t work the way the proposal says, I fix it at no cost. It doesn’t include new features or changes to what you already approved.',
    },
    {
      question: 'And after that month?',
      answer: `You can run the platform on your own or take the monthly plan, from ${monthly} MXN a month: server and backups, updates and fixes, support and small changes.`,
    },
    {
      question: 'How do I pay?',
      answer:
        '50% to start and 50% on delivery. The range on this site is an estimate; the final price goes in the proposal.',
    },
    {
      question: 'Are there any other costs?',
      answer:
        'There may be costs from other companies, such as the domain, the app stores or card payment fees. I’ll detail them in the proposal.',
    },
    {
      question: 'Can you get the equipment for me too?',
      answer:
        'Yes. If your system needs a receipt printer, barcode scanner, cash drawer or screens, I get it, install it and leave it working. It’s quoted separately from the system, and you decide whether to buy it through me or on your own. Installation is only available in the Mexico City metropolitan area.',
    },
  ],
  more: 'Is your question missing?',
}
