import { site } from '../site.ts'
import type { PrivacyContent } from '../types/index.ts'

/** Aviso de privacidad en inglés. Debe decir lo mismo que el de es/, que es el que sigue la ley mexicana. */
export const privacy: PrivacyContent = {
  open: 'Privacy notice',
  title: 'Privacy notice',
  description: 'What data I ask for in a quote, what I use it for and how to ask me to correct or delete it.',
  updated: 'Last updated: January 2, 2027.',
  sections: [
    {
      title: 'Who is responsible for your data?',
      body: [
        `${site.name}, with address in ${site.legalAddress}. I personally handle everything related to your data at ${site.email}.`,
      ],
    },
    {
      title: 'What data do I ask for?',
      body: [
        [
          'Contact: your name, your email and, only if you want to share it, your phone or WhatsApp.',
          'Your project: the name of your business, what you picked in the quote, the date you need it by and whatever you write to me. If you already have a platform, also its link or name.',
        ],
        'I don’t ask for sensitive data, financial data or passwords. Please don’t write them in the form.',
      ],
    },
    {
      title: 'What do I use it for?',
      body: [
        [
          'To reply to you by email, phone or WhatsApp and schedule the video call.',
          'To prepare your quote, the proposal and, if you decide to go ahead, the contract.',
        ],
        'All of this is needed to take care of what you ask me for. I don’t use your data for advertising or for anything that needs separate permission. If I ever wanted to use it for something else, I would ask you first.',
      ],
    },
    {
      title: 'Who do I share it with?',
      body: [
        'I don’t sell your data or transfer it to anyone, unless an authority requires it from me under the law.',
        'I work with two providers that handle it on my behalf: Google, which stores the messages (Firebase, with servers in the United States) and my email (Gmail), and Cloudflare, which publishes this site.',
        'When you send your quote, Google’s reCAPTCHA checks that it isn’t an automated message. To do that, it analyzes data about your browser and connection, under Google’s privacy policy (policies.google.com/privacy) and terms (policies.google.com/terms).',
        'If you leave your WhatsApp and I write to you there, our conversation also goes through that app.',
      ],
    },
    {
      title: 'How long do I keep it?',
      body: [
        'If we don’t end up working together, I delete your message no later than 12 months after our last communication. If we do, I keep your data for as long as the project lasts and for the time the law requires.',
      ],
    },
    {
      title: 'How can you limit its use or withdraw your permission?',
      body: [
        `Write to me at ${site.email} whenever you want and tell me if you’d like me to stop using your data, use it only for something specific or delete it. I’ll confirm by email.`,
      ],
    },
    {
      title: 'What are your rights?',
      body: [
        'You can ask me to show you your data, correct it, delete it or stop using it. Mexican law calls these ARCO rights (access, rectification, cancellation and opposition), and they are free.',
        `To use them, send me an email at ${site.email} with:`,
        [
          'Your name and an email or other way to reply to you.',
          'An ID. If someone else asks on your behalf, also theirs and the document that allows them to represent you.',
          'Which data it is and what you want me to do with it.',
          'If it’s a correction, the right information and something to support it.',
        ],
        'I’ll reply within 20 business days and, if it applies, do it within the following 15 business days. If the case calls for it, each period can be extended once for the same time, and I would let you know.',
        'If you disagree with my reply, you can go to Mexico’s Secretaría Anticorrupción y Buen Gobierno.',
      ],
    },
    {
      title: 'What is stored in your browser?',
      body: [
        'Only the language and theme you picked, to remember them next time. When you send a quote, reCAPTCHA may store a security cookie. I don’t use advertising or analytics cookies.',
      ],
    },
    {
      title: 'What if this notice changes?',
      body: [
        'I publish the new version on this same page, with its date. If it changes what I use the data you already gave me for, I’ll write to the email you left and ask for your permission again.',
      ],
    },
  ],
  emailCta: 'Email me about my data',
  emailSubject: 'My personal data',
  short: `${site.name}, with address in ${site.legalAddress}, uses your name, your email, your phone (if you leave it) and what you share about your project to reply to you and prepare your quote, not for advertising. To limit its use, write to ${site.email}. Sending is protected by Google’s reCAPTCHA.`,
  shortLink: 'See the full privacy notice',
}
