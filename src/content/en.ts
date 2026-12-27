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
          'A point-of-sale (POS) system for restaurants, already part of a real business’s daily operations.',
        tech: ['React', 'TypeScript', 'Firebase'],
        demo: 'pos',
      },
      {
        title: 'Production tracking system',
        badge: 'Internal tool',
        description:
          'An internal platform for a medical manufacturing company: it tracks every order from quote to delivery, with quality control, lot-based inventory and a meetings module with minutes and action items.',
        tech: ['React', 'JavaScript', 'Shared database'],
        demo: 'production',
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

  // Interactive demos: everything is made up (no company names or client data).
  demos: {
    title: 'Interactive demos',
    description:
      'Quick versions of my projects, so you can see what they can do. Everything is made up: no company names or client data.',
    fakeData: 'Sample data',
    back: 'Back to the site',
    appsLabel: 'Choose a demo',
    stepsLabel: 'Demo features',
    prev: 'Previous',
    next: 'Next',
    nextApp: (name) => `Next: ${name}`,
    loading: 'Loading the demo…',
    locale: 'en-US',
    apps: {
      pos: {
        tab: 'Point of sale',
        windowTitle: 'Point of sale · Demo Restaurant',
        steps: [
          {
            title: 'Tables and orders',
            description: 'Pick a table and build the check in seconds.',
            hint: 'Tap a dish to add it to the check.',
          },
          {
            title: 'Kitchen',
            description: 'The ticket shows up on the kitchen screen on its own, with its wait time.',
            hint: 'Mark a ticket as ready.',
          },
          {
            title: 'Payment',
            description: 'Take cash or card payments, tip included.',
            hint: 'Choose the payment method and tip, then charge.',
          },
          {
            title: 'Daily report',
            description: 'Sales, checks and best sellers, in real time.',
            hint: 'Whatever you charge shows up here instantly.',
          },
        ],
        tablesLabel: 'Tables',
        tableName: (table) => `Table ${table}`,
        free: 'Free',
        busy: 'Taken',
        categoriesLabel: 'Menu categories',
        categories: [
          {
            name: 'Food',
            items: [
              { id: 'tacos', name: 'Al pastor tacos', price: 45 },
              { id: 'enchiladas', name: 'Green enchiladas', price: 120 },
              { id: 'pozole', name: 'Red pozole', price: 135 },
            ],
          },
          {
            name: 'Drinks',
            items: [
              { id: 'horchata', name: 'Horchata', price: 35 },
              { id: 'limonada', name: 'Lemonade', price: 35 },
              { id: 'cafe', name: 'Café de olla', price: 30 },
            ],
          },
          {
            name: 'Desserts',
            items: [
              { id: 'flan', name: 'Flan', price: 55 },
              { id: 'churros', name: 'Churros', price: 50 },
              { id: 'pastel', name: 'Sweet corn cake', price: 60 },
            ],
          },
        ],
        lineItem: (quantity, item) => `${quantity}× ${item}`,
        checkTitle: 'Check',
        emptyCheck: 'The check is empty. Tap a dish to add it.',
        addOne: (item) => `Add ${item}`,
        removeOne: (item) => `Remove ${item}`,
        subtotal: 'Subtotal',
        total: 'Total',
        sendToKitchen: 'Send to kitchen',
        inKitchen: 'In the kitchen',
        paidBadge: 'Paid',
        newCheck: 'New check',
        kitchenTitle: 'Kitchen tickets',
        justNow: 'Now',
        minutesAgo: (minutes) => `${minutes} min ago`,
        markReady: 'Mark ready',
        ready: 'Ready',
        notSent: 'Your check hasn’t reached the kitchen yet.',
        sendNow: 'Send it now',
        otherTickets: [
          {
            table: 2,
            minutes: 12,
            items: [
              { id: 'enchiladas', quantity: 2 },
              { id: 'limonada', quantity: 2 },
            ],
          },
          {
            table: 5,
            minutes: 4,
            items: [
              { id: 'pozole', quantity: 1 },
              { id: 'cafe', quantity: 1 },
            ],
          },
        ],
        paymentMethod: 'Payment method',
        cash: 'Cash',
        card: 'Card',
        tip: 'Tip',
        tipOption: (percent) => (percent === 0 ? 'No tip' : `${percent}%`),
        charge: (amount) => `Charge ${amount}`,
        goToOrder: 'Go to the order',
        paidTitle: 'Payment recorded!',
        paidDetail: (amount, method) => `${amount} charged by ${method.toLowerCase()}.`,
        viewReport: 'View report',
        salesToday: 'Today’s sales',
        checks: 'Checks',
        averageCheck: 'Average check',
        topSellers: 'Best sellers',
        unitsSold: (units) => `${units} sold`,
        baseSales: 18450,
        baseChecks: 52,
        topSellersData: [
          { id: 'tacos', units: 96 },
          { id: 'horchata', units: 74 },
          { id: 'enchiladas', units: 41 },
          { id: 'churros', units: 33 },
        ],
        saleIncluded: 'It already includes what you charged in the demo.',
        saleMissing: 'Charge the check and you’ll see it here.',
        goToPayment: 'Go to payment',
      },
      production: {
        tab: 'Production tracking',
        windowTitle: 'Production · Demo Plant',
        steps: [
          {
            title: 'Order board',
            description: 'Every order and the stage it’s in, at a glance.',
            hint: 'Tap an order to see its tracking.',
          },
          {
            title: 'Stage tracking',
            description: 'Each stage has an owning team, and only that team can mark it done.',
            hint: 'Switch teams and complete the current stage.',
          },
          {
            title: 'Inventory',
            description: 'Stock for every material, with alerts when something drops below minimum.',
            hint: 'Log some usage and watch the stock change.',
          },
          {
            title: 'Meetings and action items',
            description: 'Minutes from the weekly meeting, with action items passed between teams.',
            hint: 'Close an action item or hand it to another team.',
          },
        ],
        areas: ['Design', 'Purchasing', 'Engineering', 'Quality', 'Sales'],
        stages: [
          { name: 'Design', area: 0 },
          { name: 'Quote', area: 1 },
          { name: 'Prototype', area: 2 },
          { name: 'Client approval', area: 4 },
          { name: 'Manufacturing', area: 2 },
          { name: 'Quality release', area: 3 },
          { name: 'Delivery', area: 4 },
        ],
        columns: [
          { name: 'Design and quote', stages: [0, 1] },
          { name: 'Prototype', stages: [2, 3] },
          { name: 'Manufacturing', stages: [4] },
          { name: 'Quality and delivery', stages: [5, 6] },
        ],
        orders: [
          { code: 'ORD-1041', client: 'Client A', product: 'Custom part', stage: 1 },
          { code: 'ORD-1042', client: 'Client B', product: 'Working prototype', stage: 3 },
          { code: 'ORD-1043', client: 'Client C', product: 'Custom part', stage: 5 },
          { code: 'ORD-1044', client: 'Distributor D', product: 'Batch of 3 parts', stage: 4 },
          { code: 'ORD-1045', client: 'Client E', product: 'Custom part', stage: 0 },
        ],
        orderLabel: 'Order',
        viewAs: 'View as',
        currentStage: 'Current stage',
        completeStage: 'Complete stage',
        stageCompleted: (stage) => `“${stage}” stage completed.`,
        notYourTurn: (area) => `This stage belongs to ${area}. Switch teams to complete it.`,
        delivered: 'Delivered',
        deliveredDetail: 'Order delivered: all of its stages are complete.',
        stageDone: 'Done',
        stageCurrent: 'In progress',
        stagePending: 'Pending',
        warehouseAlert: (count) =>
          count === 1 ? '1 material is below minimum' : `${count} materials are below minimum`,
        warehouseOk: 'All materials are above minimum',
        materials: [
          { name: 'Polymer sheet', unit: 'cm²', stock: 1800, min: 600, use: 250 },
          { name: 'Printing resin', unit: 'ml', stock: 1150, min: 1000, use: 200 },
          { name: 'Prototype filament', unit: 'g', stock: 2400, min: 500, use: 350 },
          { name: 'Packaging bags', unit: 'pcs', stock: 42, min: 50, use: 6 },
        ],
        minimum: (amount) => `Minimum: ${amount}`,
        belowMin: 'Below minimum',
        enough: 'In stock',
        consume: (amount) => `Use ${amount}`,
        resetStock: 'Reset stock',
        meetingTitle: 'Weekly meeting · Monday 9:00',
        agendaTitle: 'Agenda',
        agenda: ['Order progress', 'Materials to buy', 'Last week’s action items'],
        tasksTitle: 'Action items',
        tasks: [
          { text: 'Confirm the delivery date for ORD-1042', area: 4 },
          { text: 'Order printing resin', area: 1 },
          { text: 'Review the prototype for ORD-1043', area: 3 },
          { text: 'Adjust the design for ORD-1045', area: 0 },
        ],
        tasksDone: (done, total) => `${done} of ${total} closed`,
        passTo: 'Owner',
        passedTo: (area) => `Action item handed to ${area}.`,
      },
      rewards: {
        tab: 'Rewards app',
        windowTitle: 'Demo Café',
        steps: [
          {
            title: 'Points card',
            description:
              'Customers earn points with every purchase and see how close they are to their reward.',
            hint: 'Simulate a purchase to earn points.',
          },
          {
            title: 'Redeem rewards',
            description: 'They trade points for rewards with a code they show at the register.',
            hint: 'Redeem an available reward.',
          },
          {
            title: 'Promotions',
            description: 'Alerts and promotions that bring them back more often.',
            hint: 'Simulate a notification.',
          },
        ],
        tabs: ['Card', 'Rewards', 'Promos'],
        customer: 'Ana',
        greeting: (name) => `Hi, ${name}`,
        level: 'Silver level',
        points: 'points',
        initialPoints: 120,
        purchasePoints: 50,
        simulatePurchase: (points) => `Simulate a purchase (+${points} points)`,
        pointsAdded: (points) => `You earned ${points} points.`,
        toNextReward: (points, reward) => `${points} points to go for: ${reward}`,
        rewardReady: 'You have rewards to redeem!',
        rewardsTitle: 'Rewards',
        rewardItems: [
          { name: 'Americano', cost: 150 },
          { name: 'Dessert of the day', cost: 250 },
          { name: 'Breakfast for two', cost: 600 },
        ],
        redeem: 'Redeem',
        missing: (points) => `${points} pts to go`,
        codeTitle: 'Show this code at the register',
        codeHint: 'Valid for 15 minutes',
        done: 'Done',
        redeemed: (reward) => `You redeemed: ${reward}.`,
        promosTitle: 'Promotions',
        promos: [
          { title: '2-for-1 desserts', detail: 'Today, 5 to 7 pm.' },
          { title: 'Double points', detail: 'This weekend, on purchases of $150 or more.' },
          { title: 'Birthday treat', detail: 'A free dessert during your birthday month.' },
        ],
        simulateNotification: 'Simulate a notification',
        notificationTitle: 'Double points today!',
        notificationBody: 'Your favorite coffee earns double points until 7 pm.',
        now: 'now',
      },
    },
  },
}
