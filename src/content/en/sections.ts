import { site } from '../site.ts'
import type { SiteSections } from '../types/index.ts'

/**
 * Textos en inglés de las secciones del sitio, en el orden en que aparecen en la página:
 * menú, portada, sobre mí, servicios, proyectos, qué incluye, perfil, preguntas, contacto y pie.
 * `site` trae lo que no se traduce (el nombre y los lenguajes de programación).
 */
export const sections: SiteSections = {
  meta: {
    title: 'Jaime Calderón · Web and iOS & Android app development',
    description:
      'I build websites and apps for iOS and Android from Mexico City. Explore my services, projects and how I work.',
  },

  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    homeLink: `${site.name}, go to top`,
    opensInNewTab: '(opens in a new tab)',
  },

  nav: {
    about: 'About',
    services: 'Services',
    projects: 'Projects',
    included: 'What’s included',
    profile: 'Profile',
    contact: 'Contact',
  },

  controls: {
    languageLabel: 'Language',
    themeLabel: 'Theme',
    themeOptions: {
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
  },

  hero: {
    greeting: 'Hi, I’m',
    tagline: 'I build websites and apps for iOS and Android.',
    ctaProjects: 'Explore projects',
    ctaServices: 'Explore services',
    ctaCv: 'Download CV',
    cvUnavailable: 'My CV will be available soon. In the meantime, email me and I’ll send it over.',
  },

  about: {
    eyebrow: 'About me',
    title: 'At a glance',
    description:
      'I graduated in Mechanical Engineering from Universidad Panamericana and worked as a backend developer at a startup. I combine engineering rigor with software development to build clear, fast and easy-to-use websites, apps and custom systems.',
    locationLabel: 'Location',
    location: 'Mexico City, Mexico',
    languagesLabel: 'Programming languages',
    servicesLabel: 'Services',
    servicesLink: 'See services',
  },

  services: {
    eyebrow: 'Services',
    title: 'What I can do for your business',
    description:
      'From your website to an app on the Apple and Google stores, tailored to what you need.',
    items: [
      {
        icon: 'web',
        title: 'Web development',
        description:
          'Fast, responsive websites and web apps that are easy to update, so customers can find you and get in touch.',
        tags: ['React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        icon: 'ios',
        title: 'iOS apps',
        description:
          'Native iPhone and iPad apps built with SwiftUI: smooth, with the look and feel Apple users expect.',
        tags: ['Swift', 'SwiftUI'],
      },
      {
        icon: 'android',
        title: 'Android apps',
        description: 'Android apps that look and work great on any screen size.',
        tags: ['Kotlin', 'Jetpack Compose'],
      },
      {
        icon: 'loyalty',
        title: 'Restaurant loyalty programs',
        description:
          'Points and rewards programs that bring customers back and help you get to know them better.',
        tags: ['Web', 'iOS', 'Android'],
      },
    ],
  },

  projects: {
    eyebrow: 'Projects',
    title: 'Recent work',
    description:
      'Some projects I’ve built. For confidentiality, I don’t show company names or their clients’ data.',
    techLabel: 'Technologies',
    viewProject: 'View project',
    viewDemo: 'View demo',
    privateProject: 'Private project · no public link',
    githubCta: 'See more on GitHub',
    // Los proyectos reales van sin nombre de producto ni de empresa.
    // `demo` abre su demo interactiva (sus textos están en demos.ts y en un archivo por demo).
    items: [
      {
        title: 'Restaurant point of sale',
        badge: 'In use',
        description:
          'A point-of-sale (POS) system used every day in a real restaurant: table orders, kitchen screen, payments, end-of-shift cash count and stats.',
        tech: ['React', 'TypeScript', 'Firebase'],
        demo: 'pos',
      },
      {
        title: 'Production tracking system',
        badge: 'Internal tool',
        description:
          'An internal platform for a manufacturing company: it tracks every order from quote to delivery, with production statuses, lot-based inventory, databases and a meetings module with minutes and action items.',
        tech: ['React', 'JavaScript', 'Shared database'],
        demo: 'production',
      },
      {
        title: 'Online booking system',
        badge: 'Example',
        description:
          'Example project: clients book and pay a deposit from their phone, the time is held automatically, and you see your schedule, your money and your packages in one place.',
        tech: ['React', 'TypeScript', 'Firebase', 'Online payments'],
        demo: 'booking',
      },
      {
        title: 'Rewards app',
        badge: 'Example',
        description:
          'Example project: an iOS and Android app where customers earn points and redeem them for rewards.',
        tech: ['SwiftUI', 'Kotlin', 'Firebase'],
        demo: 'rewards',
      },
    ],
  },

  included: {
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
  },

  profile: {
    eyebrow: 'Profile',
    title: 'Education and experience',
    description: 'My education, experience, tools and certifications.',
    education: {
      title: 'Education',
      items: [
        {
          degree: 'Mechanical Engineering',
          institution: 'Universidad Panamericana',
          status: 'Graduated',
          description:
            'Mechanical design, mechanics of materials, thermodynamics and dynamics, with hands-on structural analysis, manufacturing and prototyping.',
        },
      ],
    },
    experience: {
      title: 'Experience',
      // Sin nombres de empresa (MJC sí va: es voluntariado, no un empleador).
      items: [
        {
          role: 'Red Bull SoapBox México',
          period: '2024',
          description:
            'End-to-end vehicle design in SolidWorks with FEA structural analysis, plus fabrication, testing and project management for the official competition, broadcast live nationwide.',
        },
        {
          role: 'Backend developer · web platform (startup)',
          period: '2022 – 2023',
          description:
            'Built backend features and handled system maintenance, testing and optimization, working directly with the design and frontend teams.',
        },
        {
          role: 'Math and physics tutor',
          period: '2020 – 2024',
          description:
            'One-on-one tutoring in algebra, calculus and physics, with exercises, study guides and step-by-step explanations.',
        },
        {
          role: 'Volunteer · MJC',
          period: '2011 – 2025',
          description:
            'Led and coordinated youth groups; planned, organized and ran group activities and events.',
        },
      ],
    },
    skills: {
      title: 'Technical skills',
      groups: [
        { category: 'Languages', items: site.programmingLanguages },
        {
          category: 'Web & mobile',
          items: ['SwiftUI', 'React', 'Jetpack Compose', 'Firebase', 'Git'],
        },
        {
          category: 'Engineering & analysis',
          items: [
            'SolidWorks (CSWA)',
            'ANSYS Workbench',
            'FEA',
            '3D modeling & GD&T',
            'DFM/DFA',
            'Manufacturing & prototyping',
            'MATLAB',
            'Microsoft Office',
          ],
        },
        {
          category: 'General',
          items: [
            'Problem solving',
            'Basic project management',
            'Cross-functional teamwork',
            'Technical communication & teaching',
          ],
        },
      ],
    },
    certifications: {
      title: 'Certifications',
      items: [
        {
          title: 'SOLIDWORKS Design Associate (CSWA)',
          detail: 'Certification ID: C-UVBXZPE29R',
        },
        { title: 'Advanced English', detail: 'Cambridge First Certificate (FCE) and TOEFL' },
        {
          title: 'Santander Open Academy',
          detail:
            'ChatGPT Fundamentals, Effective and Persuasive Writing, Excel, and Responsible Prompting',
        },
      ],
    },
  },

  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Common questions before we start',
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
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Have a project in mind?',
    description: 'Tell me what you need and I’ll get back to you within 2 business days.',
    emailLabel: 'Email',
    emailCta: 'Send an email',
    copyCta: 'Copy email',
    copied: 'Email copied!',
    quote: {
      title: 'Build your project and see your estimate',
      description:
        'Pick who will use it, where and what for. At the end you’ll see a summary with the price range and the next steps.',
      cta: 'Get a quote',
    },
  },

  footer: {
    copyright: (year) => `© ${year} ${site.name}. All rights reserved.`,
    backToTop: 'Back to top',
    githubLabel: 'GitHub profile',
    emailLabel: 'Send an email',
  },
}
