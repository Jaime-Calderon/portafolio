import type { FaqContent } from '../types/index.ts'

/** Textos en inglés de las preguntas frecuentes y de su invitación en la principal. */
export const faq: FaqContent = {
  open: 'FAQ',
  teaser: {
    eyebrow: 'Frequently asked questions',
    title: 'Have questions?',
    description: 'Here are the most common answers about changes, payments, timing and other costs.',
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
      question: 'How long does it take?',
      answer:
        'It depends on what you pick; you see an estimate when you get a quote. The clock starts once you’ve made the first payment and given me your material. If something is delayed, the date moves back.',
    },
    {
      question: 'Can I bring the information I already have?',
      answer:
        'Yes. A tidy Excel file has a fixed price. I look at a notebook or another system first, because it depends on how much information there is and what shape it’s in. We check it together before you start using the platform.',
    },
    {
      question: 'Are there any other costs?',
      answer:
        'There may be costs from other companies, such as the domain, the app stores or card payment fees. I’ll detail them in the proposal.',
    },
  ],
  more: 'Is your question missing?',
}
