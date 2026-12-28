import { site } from '../site.ts'
import type { SiteSections } from '../types/index.ts'

/**
 * Textos en inglés de las secciones del sitio, en el orden en que aparecen en la página:
 * menú, portada, sobre mí, servicios, proyectos, proceso, perfil, contacto y pie.
 * `site` trae lo que no se traduce (tu nombre, los lenguajes de programación).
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
    process: 'Process',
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
        // TODO: confirm the technologies you use for web (your CV doesn't list them).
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
        // TODO: confirm the technologies you use for Android.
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
    // Real projects go without product or company names.
    // `demo` opens its interactive demo (texts are in `demos`, at the end of this file).
    items: [
      // TODO: fill in the real features and confirm the technologies.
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
      // TODO: replace this example project.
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

  process: {
    eyebrow: 'Process',
    title: 'How we work, step by step',
    description:
      'A clear process, so you always know where your project stands and what comes next.',
    stepLabel: 'Step',
    steps: [
      {
        icon: 'call',
        title: 'Video call',
        description: 'We talk about your needs, your business and what you want to achieve.',
      },
      {
        icon: 'proposal',
        title: 'Proposal with packages',
        description:
          'I send you a proposal with clear packages (scope, timeline and cost) so you can pick the one that fits best.',
      },
      {
        icon: 'build',
        title: 'Development with a midpoint review',
        description:
          'I build your project, and halfway through we review it together to make adjustments in time.',
      },
      {
        icon: 'delivery',
        title: 'Delivery and training',
        description:
          'I hand everything over up and running and show you how to use and manage it with confidence.',
      },
    ],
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
      // From your CV. No company names for now (MJC stays: it's volunteer work, not an employer).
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
        // TODO: confirm (your CV doesn't list web or mobile technologies; I inferred them from your services).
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

  contact: {
    eyebrow: 'Contact',
    title: 'Have a project in mind?',
    description: 'Tell me what you need and I’ll get back to you as soon as possible.',
    emailLabel: 'Email',
    emailCta: 'Send an email',
    copyCta: 'Copy email',
    copied: 'Email copied!',
    form: {
      badge: 'Coming soon',
      title: 'Guided form',
      description:
        'Soon you’ll be able to describe your project step by step right here and get a tailored proposal.',
    },
  },

  footer: {
    copyright: (year) => `© ${year} ${site.name}. All rights reserved.`,
    backToTop: 'Back to top',
    githubLabel: 'GitHub profile',
    emailLabel: 'Send an email',
  },
}
