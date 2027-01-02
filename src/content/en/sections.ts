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

  nav: { home: 'Home' },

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
      'I graduated in Mechanical Engineering from Universidad Panamericana and worked as a backend developer at DivLabs, a web and app design startup. I combine engineering rigor with software development to build clear, fast and easy-to-use websites, apps and custom systems.',
    locationLabel: 'Location',
    location: 'Mexico City, Mexico',
    languagesLabel: 'Programming languages',
    servicesLabel: 'Services',
  },

  services: {
    eyebrow: 'Services',
    title: 'What I can do for your business',
    description:
      'There’s no limit: tell me what’s hard in your business and we’ll solve it with technology, whether that’s a website, an app or a system built just for you.',
    custom: {
      title: 'The service that best fits your business',
      description:
        'Put technology on your side. Here are some of the things I can do for you, and if what you need isn’t on the list, it can still be done:',
      items: [
        'Track your inventory and warehouse, even with barcodes',
        'Take payments, close out each shift and see your sales',
        'Book appointments and take deposits online',
        'Stay close to your customers with points, promotions and rewards',
        'Improve how your team works: orders, to-dos and meetings',
        'See your business numbers in clear reports',
        'Give each person their own login so they only see what’s theirs',
        'Automate what you do today by hand or in Excel',
      ],
      records: {
        title: 'Keeping records lets you see patterns',
        description:
          'Once you start recording what happens in your business, you begin to see patterns that are normally invisible: what sells most and on which days, what runs out first or which customers stopped coming. That’s a big part of the advantage of moving to a system like this.',
      },
      cta: 'Explore demos',
    },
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
    ],
    more: 'See more',
  },

  projects: {
    eyebrow: 'Projects',
    title: 'Recent work',
    description: 'Some projects I’ve built.',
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

  profile: {
    open: 'Profile',
    eyebrow: 'Profile',
    title: 'Experience and education',
    description: 'My experience, education, certifications and tools.',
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
      // Aquí sí van los nombres de empresa, como en un CV; en proyectos y demos no.
      // Primero lo de programación, aunque no quede en orden de fecha.
      items: [
        {
          role: 'Lab assistant · Granta',
          period: '2026 – present',
          description:
            'Development of an internal system for orders, inventory and meetings, with React and JavaScript.',
        },
        {
          role: 'Backend developer · DivLabs',
          period: 'Jul 2023 – Jul 2024',
          description:
            'A web and app design startup. I worked on the PostgreSQL database with SQL: designed tables, wrote queries and reports, and prepared migrations. I also managed the database’s users, passwords and permission groups, and handled system maintenance, testing and optimization with the design and frontend teams.',
        },
        {
          role: 'Red Bull SoapBox México',
          period: '2024',
          description: 'Designed, built and tested the vehicle for the competition.',
        },
        {
          role: 'Math and physics tutor',
          period: '2020 – 2024',
          description: 'One-on-one tutoring in algebra, calculus and physics.',
        },
        {
          role: 'Volunteer · MJC',
          period: '2011 – 2025',
          description: 'Coordinated youth groups and organized events.',
        },
      ],
    },
    skills: {
      title: 'Technical skills',
      groups: [
        { category: 'Languages', items: site.programmingLanguages },
        {
          category: 'Web, mobile & data',
          items: ['SwiftUI', 'React', 'Jetpack Compose', 'Firebase', 'Node.js', 'PostgreSQL', 'SQL', 'Stripe', 'Git'],
        },
        {
          category: 'Engineering & analysis',
          items: ['SolidWorks (CSWA)', 'FEA', 'MATLAB'],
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
