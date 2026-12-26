import { site } from './site.ts'
import type { Content } from './types.ts'

/**
 * English copy. Same shape as es.ts: TypeScript flags any missing text.
 * TODO comments mark placeholders to fill in.
 */
export const en: Content = {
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
    // TODO: personalize this summary.
    description:
      'I combine my engineering background with software development to build clear, fast and easy-to-use websites and apps.',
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
    description: 'A selection of projects. More case studies coming soon.',
    techLabel: 'Technologies',
    viewProject: 'View project',
    githubCta: 'See more on GitHub',
    items: [
      // TODO: confirm el punto de venta's real description, technologies and link.
      {
        title: 'Punto de venta',
        badge: 'Featured',
        description:
          'Point-of-sale system for restaurants: orders, payments and business management in one place.',
        tech: ['React', 'TypeScript', 'Firebase'],
        url: `${site.githubUrl}/punto-de-venta`,
      },
      // TODO: replace this example project.
      {
        title: 'Restaurant digital menu',
        badge: 'Example',
        description:
          'Example project: a website with an interactive menu, opening hours, location and a booking button.',
        tech: ['React', 'Tailwind CSS'],
        url: site.githubUrl,
      },
      // TODO: replace this example project.
      {
        title: 'Rewards app',
        badge: 'Example',
        description:
          'Example project: an iOS and Android app where customers earn points and redeem them for rewards.',
        tech: ['SwiftUI', 'Kotlin', 'Firebase'],
        url: site.githubUrl,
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
    description: 'My background, the tools I work with and my awards.',
    education: {
      title: 'Education',
      items: [
        {
          degree: 'Mechanical Engineering',
          // TODO: add your university (leave it empty to hide it).
          institution: '',
          status: 'In progress',
        },
      ],
    },
    experience: {
      title: 'Experience',
      // TODO: replace with your real experience (position and dates, no company names for now).
      items: [
        {
          role: 'Position TBD',
          period: 'Dates TBD',
          description: 'Describe your main responsibilities and achievements here.',
        },
        {
          role: 'Position TBD',
          period: 'Dates TBD',
          description: 'Describe your main responsibilities and achievements here.',
        },
      ],
    },
    skills: {
      title: 'Technical skills',
      // TODO: confirm your skills by category.
      groups: [
        { category: 'Languages', items: site.programmingLanguages },
        { category: 'Web', items: ['React', 'Vite', 'Tailwind CSS', 'Node.js'] },
        { category: 'Mobile', items: ['SwiftUI', 'Jetpack Compose', 'Xcode', 'Android Studio'] },
        { category: 'Data & tools', items: ['Firebase', 'Git', 'GitHub', 'Figma'] },
      ],
    },
    awards: {
      title: 'Awards',
      // TODO: replace with your real awards.
      items: [
        { title: 'Award TBD', detail: 'Institution or organization · Year' },
        { title: 'Award TBD', detail: 'Institution or organization · Year' },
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
