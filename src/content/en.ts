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
    viewsLabel: 'Demo view',
    views: { demo: 'Demo', features: 'Features' },
    whatLabel: 'What happens',
    whyLabel: 'Why it’s good',
    gainLabel: 'What your business gets',
    tryStep: 'Try it in the demo',
    cta: {
      title: 'Can you picture something like this in your business?',
      description:
        'We’ll talk over a video call about how you work, and I’ll send you a proposal with clear packages. I adapt it to your business, not the other way around.',
      contact: 'Let’s talk',
      tryDemo: 'Try the demo',
    },
    legal: (year) =>
      `© ${year} ${site.name}. These demos are simulations with made-up data, built for this site: they don’t include the code or the information of the real systems.`,
    locale: 'en-US',
    apps: {
      pos: {
        tab: 'Point of sale',
        windowTitle: 'Point of sale · Demo Restaurant',
        features: {
          audience: 'For restaurants, cafés and bars',
          headline: 'Your restaurant in order, from the first ticket to the cash count',
          summary:
            'A point of sale built for a real restaurant, where it’s used every day. Servers take the order, the kitchen sees it instantly, checkout needs no calculator, and the owner knows how the day went even when they’re not there.',
          highlights: [
            'Used every day in a real restaurant',
            'The shift report reaches the owner on WhatsApp',
            'Stats to make decisions with data',
          ],
        },
        steps: [
          {
            title: 'Tables and orders',
            description: 'Pick a table, set the number of guests and build the check in seconds.',
            hint: 'Tap a dish to add it to the check.',
            what:
              'The server picks the table, enters how many guests there are and taps the dishes. The check builds itself, with quantities and a subtotal, and you can see at a glance which tables are busy.',
            why:
              'Goodbye to paper tickets nobody can read and checks added up by hand: every dish already has its price, so the total always adds up.',
            gain: 'You serve faster during the rush, and no dish gets lost in a pile of notes.',
          },
          {
            title: 'Kitchen',
            description: 'The ticket shows up on the kitchen screen on its own, with its wait time.',
            hint: 'Mark a ticket as ready.',
            what:
              'As soon as the server sends the order, the ticket shows up on the kitchen screen with its table and how long it’s been waiting. When the dish is out, the kitchen marks it as ready.',
            why:
              'No shouting and no lost slips: the kitchen sees every ticket in one place and knows which one has waited longest.',
            gain: 'Dishes come out more evenly and your guests wait less (and complain less).',
          },
          {
            title: 'Payment',
            description: 'Cash, card or bank transfer, with tip and change calculation.',
            hint: 'Choose the payment method and tip, then charge.',
            what:
              'Choose cash, card or transfer, and the tip. If they pay cash, tap how much they handed you and the system tells you the exact change.',
            why: 'No calculator and no mistakes with change, even when someone pays with a $500 bill at 11 p.m.',
            gain: 'Every peso is recorded with its payment method, which is why the cash count almost does itself.',
          },
          {
            title: 'Cash count',
            description:
              'The live end-of-shift report: sales, cash drawer, cash movements and activity log. When the shift closes, the owner gets it on WhatsApp.',
            hint: 'Log a cash payout, count the drawer and close the shift.',
            what:
              'During the shift you see live sales, tips, discounts and how much cash should be in the drawer. You log cash in and out with a reason, count the drawer and close the shift. When you close it, the summary reaches the owner on WhatsApp.',
            why:
              'If money is missing or over, you see it right away, not at the end of the month. And the log shows who did what and when.',
            gain:
              'You sleep well: you know what came in, what went out and whether the drawer balances, even on days you didn’t go to the restaurant.',
          },
          {
            title: 'Stats',
            description: 'Sales by hour and by day, best sellers, each server and a comparison with the previous period.',
            hint: 'Change the period and sort the products by pieces or by sales.',
            what:
              'Sales by hour, day or week, compared with the previous period. You see what sells most, what earns most, what hardly anyone orders and how much each server sells. Reports also come out as PDFs.',
            why:
              'The numbers tell you things you can’t see at a glance, like how the most ordered dish isn’t always the one that earns the most.',
            gain:
              'You decide with data: how many people to schedule for the rush, which dish to promote and which one to drop from the menu.',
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
              { id: 'pastel', name: 'Corn cake', price: 60 },
            ],
          },
        ],
        lineItem: (quantity, item) => `${quantity}× ${item}`,
        checkTitle: 'Check',
        emptyCheck: 'The check is empty. Tap a dish to add it.',
        removeOne: (item) => `Remove ${item}`,
        guestsLabel: 'Guests',
        addGuest: 'Add a guest',
        removeGuest: 'Remove a guest',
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
        methods: { cash: 'Cash', card: 'Card', transfer: 'Bank transfer' },
        tip: 'Tip',
        tipOption: (percent) => (percent === 0 ? 'No tip' : `${percent}%`),
        received: 'Received',
        exact: 'Exact',
        changeDue: (amount) => `Change: ${amount}`,
        charge: (amount) => `Charge ${amount}`,
        goToOrder: 'Go to the order',
        paidTitle: 'Payment recorded!',
        paidDetail: (amount, method) => `${amount} charged by ${method.toLowerCase()}.`,
        viewShiftCut: 'See the cash count',
        shiftOpen: 'Shift open',
        shiftClosed: 'Shift closed',
        live: 'Live',
        openingTime: '1:00 PM',
        openedBy: 'Cashier',
        openedAt: (time, person, cash) => `Opened by ${person} at ${time}, with a ${cash} float.`,
        netTotal: 'Net total',
        netTotalDetail: (sales, outs, ins) => `Sales ${sales} − payouts ${outs} + cash in ${ins}`,
        sales: 'Sales',
        ordersPaid: 'Paid orders',
        cancelled: (count) => `${count} canceled`,
        averageTicket: 'Average check',
        tips: 'Tips',
        guests: 'Guests',
        perGuest: (amount) => `${amount} per guest`,
        discounts: 'Discounts and comps',
        byMethod: 'By payment method',
        drawerTitle: 'Cash drawer',
        openingCash: 'Float',
        cashSales: 'Cash sales',
        cashIn: 'Cash in',
        cashOut: 'Payouts',
        expectedCash: 'Expected',
        countedCash: 'Counted',
        countPlaceholder: 'How much is there?',
        countForMe: 'Count it for me',
        difference: 'Difference',
        balanced: 'Balanced',
        over: (amount) => `${amount} over`,
        short: (amount) => `${amount} short`,
        movementsTitle: 'Cash movements',
        movementTypes: { in: 'Cash in', out: 'Payout' },
        amountLabel: 'Amount',
        conceptLabel: 'Reason',
        conceptPlaceholder: 'E.g. gas refill',
        addMovement: 'Log it',
        baseMovements: [
          { type: 'out', amount: 350, concept: 'Ice and limes', by: 'Cashier' },
          { type: 'in', amount: 500, concept: 'Change for the drawer', by: 'Manager' },
        ],
        you: 'You',
        logTitle: 'Shift activity log',
        baseLog: [
          { time: '8:41 PM', text: 'Server 2 charged Table 1 ($612, card)' },
          { time: '8:15 PM', text: 'Manager logged a $500 cash in: change for the drawer' },
          { time: '6:02 PM', text: 'Cashier logged a $350 payout: ice and limes' },
          { time: '1:00 PM', text: 'Cashier opened the shift with a $1,000 float' },
        ],
        logSent: (table) => `You sent ${table} to the kitchen`,
        logPaid: (table, amount, method) => `You charged ${table} (${amount}, ${method.toLowerCase()})`,
        logMovement: (type, amount, concept) => `You logged a ${amount} ${type.toLowerCase()}: ${concept}`,
        logClosed: (difference) => `You closed the shift · difference ${difference}`,
        closeShift: 'Close shift',
        closeNeedsCount: 'To close it, count the cash in the drawer first.',
        reopenShift: 'Back to the shift',
        whatsappTitle: 'This is how the owner gets it on WhatsApp',
        whatsappHeader: 'Demo Restaurant · End-of-shift report',
        whatsappOrders: (paid, cancelled, ticket) => `Orders: ${paid} paid · ${cancelled} canceled · avg. check ${ticket}`,
        periodsLabel: 'Period',
        periods: {
          shift: {
            label: 'This shift',
            previous: 'vs. the previous shift',
            chartTitle: 'Sales by hour',
            axis: 'Hour',
          },
          week: {
            label: 'Last 7 days',
            previous: 'vs. the previous 7 days',
            chartTitle: 'Sales by day',
            axis: 'Day',
          },
          month: {
            label: 'Last 30 days',
            previous: 'vs. the previous 30 days',
            chartTitle: 'Sales by week',
            axis: 'Week',
          },
        },
        hourLabel: (hour) => `${hour > 12 ? hour - 12 : hour} ${hour >= 12 ? 'PM' : 'AM'}`,
        weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        weekLabel: (week) => `Wk ${week}`,
        showTable: 'Show table',
        showChart: 'Show chart',
        peak: 'Peak',
        includesDemo: 'Includes what you charged in the demo.',
        missingDemo: 'Charge a check and you’ll see it here.',
        goToPayment: 'Go to payment',
        productsTitle: 'Best sellers',
        productColumns: { product: 'Product', pieces: 'Pieces', revenue: 'Sales', share: '% of pieces' },
        sortBy: 'Sort by',
        sortOptions: { pieces: 'Pieces', revenue: 'Sales' },
        waitersTitle: 'Sales by server',
        waiterName: (index) => `Server ${index}`,
        checksCount: (count) => (count === '1' ? '1 check' : `${count} checks`),
        insightsTitle: 'What the numbers say',
        insightPeak: {
          shift: (hour, amount) => {
            const label = (value: number) => `${value > 12 ? value - 12 : value} ${value >= 12 ? 'PM' : 'AM'}`
            return `Your busiest hour is ${label(hour)} to ${label(hour + 1)} (${amount}): that’s when you want more servers and a ready kitchen.`
          },
          week: (day, amount) =>
            `Your best day is ${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][day] ?? ''} (${amount}). Use it to add staff or run promotions.`,
          month: (week, amount) => `Week ${week} was the strongest of the month (${amount}).`,
        },
        insightStar: (name, share) => `${name} is the most ordered item: ${share} of all pieces.`,
        insightEarner: (name, amount) => `${name} brings in the most money (${amount}), even though it isn’t the most ordered.`,
        insightStarEarner: (name, amount) => `${name} is the most ordered item and also brings in the most money (${amount}).`,
        insightLow: (name, pieces) =>
          `${name} barely sells (${pieces} pieces): check its price, its spot on the menu or whether to drop it.`,
        pdfTitle: 'PDF reports',
        pdfOptions: ['Last 7 days', 'Last week', 'Pick dates'],
        pdfNote:
          'In the real system, this downloads a PDF with the period’s sales, shifts, discounts, cash movements and activity log.',
      },
      production: {
        tab: 'Production tracking',
        windowTitle: 'Production · Demo Workshop',
        features: {
          audience: 'For workshops, factories and made-to-order businesses',
          headline: 'Every order, from quote to delivery, without losing track',
          summary:
            'An internal system to know where each order stands, who has it, what material is missing and what was agreed in the meeting. In the demo it’s a wood furniture workshop, but the same idea works for any business that makes things to order.',
          highlights: [
            'Clear statuses: on track, at risk or late',
            'Minutes that write themselves',
            'Inventory, purchasing and action items, connected',
          ],
        },
        steps: [
          {
            title: 'Board and statuses',
            description: 'Every order, the stage it’s in and whether it’s on track, at risk, late or on hold.',
            hint: 'Filter by status or tap an order to see its tracking.',
            what:
              'Every order on one board, sorted by status: on track, at risk, late and on hold. Each card shows the client, the current stage and the due date, and a filter shows only what worries you.',
            why: 'At a glance you know what’s going well and what’s getting stuck, without asking team by team.',
            gain: 'You hear about a delay before your client does, and you give dates you can actually meet.',
          },
          {
            title: 'Stage tracking',
            description: 'Each stage has an owning team, and only that team can close it. Everything goes into the log.',
            hint: 'Switch teams and complete the stage, or put the order on hold.',
            what:
              'Each order moves through its stages, from quote to delivery, and each stage has a responsible team: only that team can close it. If something gets stuck, the order goes on hold with a reason, and everything stays in the log.',
            why: 'Nobody skips steps or signs off on something that isn’t theirs, and every hold is explained.',
            gain: 'Fewer “wait, who had that?” moments: each team knows what’s theirs and you see where work piles up.',
          },
          {
            title: 'Lot-based inventory',
            description: 'Stock by lot, with minimum-level alerts. The oldest lot is always used first.',
            hint: 'Log usage or ask Purchasing for what’s missing.',
            what:
              'Stock is tracked by lot, and each material has a minimum. When you log usage, the system uses the oldest lot first, and if something drops below its minimum, it’s flagged and one button asks Purchasing for more.',
            why:
              'Old material doesn’t sit forgotten at the back of the warehouse, and the alert warns you before something runs out.',
            gain: 'Less waste, fewer last-minute purchases and fewer orders stalled for lack of material.',
          },
          {
            title: 'Databases',
            description: 'Clients, suppliers, products and materials in one place, with search.',
            hint: 'Search for a record or add a new one.',
            what:
              'Clients, suppliers, products and materials in one place, with a search that doesn’t care about accents. Adding a record takes seconds, and the materials table comes straight from the inventory.',
            why:
              'No more spreadsheets scattered across five computers: everyone checks the same information, always up to date.',
            gain: 'You find a phone number, a price or a supplier in seconds, and nobody works with old data.',
          },
          {
            title: 'Meeting and minutes',
            description: 'Attendance, agenda and agreements from the weekly meeting. The minutes write themselves.',
            hint: 'Mark who came, add an agreement and generate the minutes.',
            what:
              'In the weekly meeting you mark who came, check off the agenda and write down the agreements. One button generates the full minutes, ready to copy and send.',
            why:
              'What gets agreed is written down on the spot, not left in someone’s memory, and nobody has to type up the minutes afterwards.',
            gain:
              'Shorter meetings and agreements that actually get done, because everyone knows what was said and who committed to what.',
          },
          {
            title: 'Action items',
            description: 'Every action item with an owner and a due date. Overdue ones stand out, and open ones roll over to the next meeting.',
            hint: 'Close, reassign or add an action item.',
            what:
              'Every action item has an owner and a due date. Overdue ones stand out, the ones from the last meeting are flagged, and you can filter them by team or reassign them. When the meeting closes, whatever is still open moves to the next one.',
            why: 'No action item gets lost between meetings, and it’s clear who has what.',
            gain: 'Your team gets more done without you chasing anyone.',
          },
        ],
        areas: ['Sales', 'Design', 'Purchasing', 'Workshop', 'Quality'],
        stages: [
          { name: 'Quote', area: 0 },
          { name: 'Design and drawings', area: 1 },
          { name: 'Client approval', area: 0 },
          { name: 'Material purchase', area: 2 },
          { name: 'Cutting', area: 3 },
          { name: 'Assembly', area: 3 },
          { name: 'Sanding and finish', area: 3 },
          { name: 'Quality check', area: 4 },
          { name: 'Delivery', area: 0 },
        ],
        columns: [
          { name: 'Quote and design', stages: [0, 1, 2] },
          { name: 'Purchasing', stages: [3] },
          { name: 'Workshop', stages: [4, 5, 6] },
          { name: 'Quality and delivery', stages: [7, 8] },
        ],
        statuses: {
          onTrack: 'On track',
          atRisk: 'At risk',
          late: 'Late',
          paused: 'On hold',
          delivered: 'Delivered',
        },
        statusFilterLabel: 'Filter by status',
        allOrders: 'All',
        orders: [
          {
            code: 'ORD-2051',
            client: 'Demo Restaurant',
            product: 'Parota dining table',
            stage: 1,
            status: 'onTrack',
            due: 'Jan 15',
          },
          {
            code: 'ORD-2052',
            client: 'Demo Offices',
            product: '2 m pine bookcase',
            stage: 2,
            status: 'paused',
            due: 'Jan 9',
            pauseReason: 1,
          },
          {
            code: 'ORD-2053',
            client: 'Private client',
            product: 'Set of 6 oak chairs',
            stage: 5,
            status: 'atRisk',
            due: 'Jan 2',
          },
          { code: 'ORD-2054', client: 'Demo Café', product: 'Cedar bar counter', stage: 3, status: 'late', due: 'Dec 28' },
          {
            code: 'ORD-2055',
            client: 'Demo Hotel',
            product: '8 floating shelves',
            stage: 6,
            status: 'onTrack',
            due: 'Jan 5',
          },
          {
            code: 'ORD-2056',
            client: 'Private client',
            product: 'Mahogany front door',
            stage: 7,
            status: 'onTrack',
            due: 'Dec 30',
          },
          {
            code: 'ORD-2057',
            client: 'Demo Store',
            product: '40 cutting boards',
            stage: 4,
            status: 'atRisk',
            due: 'Dec 31',
          },
          {
            code: 'ORD-2058',
            client: 'Demo Studio',
            product: 'Walnut desk',
            stage: 0,
            status: 'onTrack',
            due: 'Jan 20',
          },
        ],
        dueOn: (date) => `Due: ${date}`,
        emptyColumn: 'No orders',
        orderLabel: 'Order',
        viewAs: 'View as',
        currentStage: 'Current stage',
        completeStage: 'Complete stage',
        stageCompleted: (stage) => `“${stage}” completed.`,
        notYourTurn: (area) => `This stage belongs to ${area}. Switch teams to complete it.`,
        deliveredDetail: 'Order delivered: every stage is complete.',
        stageDone: 'Done',
        stageCurrent: 'In progress',
        stagePending: 'Pending',
        pause: 'Put on hold',
        resume: 'Resume',
        pauseReasonLabel: 'Reason for the hold',
        pauseReasons: ['Waiting for material', 'Waiting for the client', 'Machine under maintenance'],
        pausedNotice: (reason) => `Order on hold: ${reason.toLowerCase()}.`,
        resumedNotice: 'Order resumed.',
        pausedHint: 'Resume the order to continue with its stages.',
        historyTitle: 'Order log',
        historyCompleted: (area, stage) => `${area} completed “${stage}”`,
        historyPaused: (area, reason) => `${area} put the order on hold: ${reason.toLowerCase()}`,
        historyResumed: (area) => `${area} resumed the order`,
        daysAgo: (days) => (days === 0 ? 'Today' : days === 1 ? 'Yesterday' : `${days} days ago`),
        now: 'Now',
        warehouseAlert: (count) => (count === 1 ? '1 material is below minimum' : `${count} materials are below minimum`),
        warehouseOk: 'Every material is above minimum',
        materials: [
          {
            name: '2.5 m pine board',
            unit: 'pcs',
            min: 40,
            use: 6,
            lots: [
              { code: 'L-118', received: 'Dec 2', quantity: 18 },
              { code: 'L-124', received: 'Dec 16', quantity: 60 },
            ],
          },
          {
            name: '18 mm birch plywood',
            unit: 'sheets',
            min: 12,
            use: 2,
            lots: [
              { code: 'L-120', received: 'Dec 5', quantity: 4 },
              { code: 'L-127', received: 'Dec 20', quantity: 10 },
            ],
          },
          {
            name: 'Matte polyurethane varnish',
            unit: 'L',
            min: 20,
            use: 4,
            lots: [
              { code: 'L-115', received: 'Nov 28', quantity: 7 },
              { code: 'L-126', received: 'Dec 18', quantity: 9 },
            ],
          },
          {
            name: '1½" wood screw',
            unit: 'pcs',
            min: 1500,
            use: 250,
            lots: [
              { code: 'L-110', received: 'Nov 20', quantity: 900 },
              { code: 'L-125', received: 'Dec 17', quantity: 2000 },
            ],
          },
          {
            name: '120-grit sandpaper',
            unit: 'sheets',
            min: 50,
            use: 10,
            lots: [{ code: 'L-121', received: 'Dec 9', quantity: 64 }],
          },
          {
            name: 'Soft-close hinge',
            unit: 'pcs',
            min: 30,
            use: 4,
            lots: [{ code: 'L-119', received: 'Dec 3', quantity: 22 }],
          },
        ],
        lotsLabel: 'Lots',
        minimum: (amount) => `Minimum: ${amount}`,
        belowMin: 'Below minimum',
        enough: 'Enough',
        consume: (amount) => `Use ${amount}`,
        fifoUsed: (amount, lots) =>
          lots.length === 1
            ? `${amount} used from lot ${lots[0]}, the oldest one.`
            : `${amount} used from lots ${lots.join(' and ')}, oldest first.`,
        requestPurchase: 'Ask Purchasing',
        purchaseRequested: 'Requested',
        purchaseNotice: (material) => `Request sent to Purchasing: ${material}. It’s now on their action items.`,
        purchaseTask: (material) => `Restock ${material.toLowerCase()}`,
        resetStock: 'Reset stock',
        databasesLabel: 'Databases',
        databases: [
          {
            name: 'Clients',
            columns: ['Name', 'Type', 'City', 'Orders'],
            rows: [
              ['Demo Restaurant', 'Restaurant', 'Monterrey', '4'],
              ['Demo Café', 'Café', 'Querétaro', '2'],
              ['Demo Hotel', 'Hotel', 'Mérida', '6'],
              ['Demo Offices', 'Corporate', 'Mexico City', '3'],
              ['Demo Store', 'Store', 'Puebla', '5'],
              ['Demo Studio', 'Architecture', 'León', '1'],
              ['Private client', 'Individual', '—', '9'],
            ],
          },
          {
            name: 'Suppliers',
            columns: ['Name', 'Supplies', 'Lead time', 'Rating'],
            rows: [
              ['Demo Lumber', 'Pine, oak and parota', '3 days', '4.8'],
              ['Demo Plywood', 'Plywood and MDF', '5 days', '4.5'],
              ['Demo Finishes', 'Varnish and stains', '2 days', '4.7'],
              ['Demo Hardware', 'Hinges and handles', '4 days', '4.2'],
              ['Demo Supply', 'Screws and sandpaper', '1 day', '4.6'],
            ],
          },
          {
            name: 'Products',
            columns: ['Product', 'Category', 'Wood', 'Build time'],
            rows: [
              ['Dining table', 'Tables', 'Parota', '15 days'],
              ['Chair', 'Chairs', 'Oak', '4 days'],
              ['Bookcase', 'Storage', 'Pine', '8 days'],
              ['Floating shelf', 'Storage', 'Pine', '2 days'],
              ['Door', 'Carpentry', 'Mahogany', '10 days'],
              ['Bar counter', 'Commercial', 'Cedar', '12 days'],
              ['Cutting board', 'Kitchen', 'Parota', '1 day'],
              ['Desk', 'Office', 'Walnut', '9 days'],
            ],
          },
        ],
        materialsTable: { name: 'Materials', columns: ['Material', 'Stock', 'Minimum', 'Lots'] },
        searchLabel: 'Search',
        searchPlaceholder: (table) => `Search ${table.toLowerCase()}…`,
        recordsCount: (count) => (count === 1 ? '1 record' : `${count} records`),
        noResults: 'No results.',
        newRecord: 'New record',
        newRecordLabel: 'Record name',
        save: 'Save',
        recordAdded: (name) => `Record added: ${name}.`,
        materialsAuto: 'This table updates itself with what happens in the inventory.',
        meetingTitle: 'Weekly meeting',
        meetingDate: 'Monday, December 28 · 9:00 AM',
        attendeesTitle: 'Attendees',
        present: 'Present',
        absent: 'Absent',
        attendance: (present, total) => `${present} of ${total} teams`,
        initialAbsent: [4],
        agendaTitle: 'Agenda',
        agenda: [
          'Order progress and this week’s deliveries',
          'Materials below minimum and purchasing',
          'Action items from the last meeting',
          'Table saw maintenance',
        ],
        agreementsTitle: 'Agreements',
        agreements: [
          'Prioritize the bar counter for ORD-2054: it’s already late.',
          'Buy varnish and hinges before Wednesday.',
        ],
        agreementLabel: 'New agreement',
        agreementPlaceholder: 'Write an agreement…',
        addAgreement: 'Add',
        generateMinute: 'Generate minutes',
        minuteTitle: (date) => `Weekly meeting minutes · ${date}`,
        minuteAttendees: 'Attended',
        minuteAbsent: 'Absent',
        minuteAgenda: 'Topics',
        minuteAgreements: 'Agreements',
        minuteTasks: 'Action items',
        minuteTaskLine: (text, area, due, done) => `[${done ? 'x' : ' '}] ${text} — ${area}, due ${due}`,
        covered: 'Covered',
        notCovered: 'Not covered',
        copyMinute: 'Copy minutes',
        copied: 'Copied!',
        previousMeetingsTitle: 'Previous meetings',
        previousMeetings: [
          { date: 'Monday, December 21', summary: '5 teams · 3 agreements · 6 of 8 action items closed' },
          { date: 'Monday, December 14', summary: '4 teams · 2 agreements · 7 of 7 action items closed' },
        ],
        tasksTitle: 'Action items',
        tasks: [
          {
            text: 'Confirm the bookcase measurements for ORD-2052 with the client',
            area: 0,
            due: 'Dec 23',
            overdue: true,
            carried: true,
          },
          { text: 'Order matte varnish and hinges', area: 2, due: 'Dec 29', overdue: false, carried: false },
          { text: 'Sharpen the table saw blades', area: 3, due: 'Dec 30', overdue: false, carried: false },
          { text: 'Check the finish on the door for ORD-2056', area: 4, due: 'Dec 29', overdue: false, carried: false },
          { text: 'Send the desk render for ORD-2058', area: 1, due: 'Jan 2', overdue: false, carried: false },
          { text: 'Get a shipping quote for the ORD-2054 bar counter', area: 2, due: 'Dec 22', overdue: true, carried: true },
          { text: 'Schedule the shelf delivery for ORD-2055', area: 0, due: 'Jan 5', overdue: false, carried: false },
        ],
        tasksDone: (done, total) => `${done} of ${total} closed`,
        overdueCount: (count) => `${count} overdue`,
        filterAll: 'All teams',
        passTo: 'Owner',
        passedTo: (area) => `Action item handed to ${area}.`,
        overdueLabel: 'Overdue',
        carriedLabel: 'From the last meeting',
        dueLabel: (date) => `Due ${date}`,
        newTaskLabel: 'New action item',
        newTaskPlaceholder: 'Write the action item…',
        newTaskArea: 'Owner',
        newTaskDue: 'Due',
        dueOptions: ['Dec 31', 'Jan 4', 'Jan 11'],
        addTask: 'Add',
        taskAdded: (area) => `Action item added for ${area}.`,
        closeMeeting: 'Close meeting',
        meetingClosed: (open, date) =>
          open === 0
            ? 'Meeting closed: no open action items left.'
            : `Meeting closed. ${open === 1 ? 'The open action item rolls' : `The ${open} open action items roll`} over to the ${date} meeting.`,
        nextMeetingDate: 'January 4',
        meetingClosedBadge: 'Meeting closed',
      },
      booking: {
        tab: 'Appointment booking',
        windowTitle: 'Bookings · Demo Studio',
        features: {
          audience: 'For studios, clinics, barbershops and any business that runs on appointments',
          headline: 'Your schedule fills itself, and you get paid the moment they book',
          summary:
            'An online booking system: clients book and pay from their phone, the time is held instantly, and you see your schedule, your money and your packages in one place. It’s an example project so you can see how it would work in your business.',
          highlights: ['Bookings any time, no double booking', 'Deposits and online payments', 'Packages and client accounts'],
        },
        steps: [
          {
            title: 'Book online',
            description:
              'Clients pick a service, day and time from their phone, and only see the times that are actually free.',
            hint: 'Pick a service, a day and a free time.',
            what:
              'Your client opens your link, picks a service and only sees the times where it fits: if a massage takes 90 minutes, it won’t offer a time that runs into another appointment or your lunch break.',
            why:
              'Nobody has to text you “any openings tomorrow?” and wait for a reply. They can book at 11 p.m. while you sleep.',
            gain: 'More appointments without living on WhatsApp, and no more double bookings.',
          },
          {
            title: 'Pay and book',
            description:
              'They hold the spot with a deposit, pay in full, buy a package or use the one they have. Once they pay, the time is blocked.',
            hint: 'Choose how to pay and book the appointment.',
            what:
              'Before confirming, your client pays a deposit, the full price or a discounted package; if they already have a package, they use one of its sessions. As soon as they pay, that time disappears for everyone else.',
            why: 'People who paid show up. And a discounted package gives clients a reason to come back.',
            gain: 'Fewer no-shows, money up front and clients who already paid for their next visits.',
          },
          {
            title: 'Your schedule',
            description: 'Every day’s appointments: who’s coming, when, what they paid and what’s still due.',
            hint: 'Tap an appointment to charge it, or a free slot to block it.',
            what:
              'Each day is a timeline showing what everyone paid and what’s left. You collect the rest in one tap, mark no-shows and block the times you can’t work.',
            why: 'What used to live in a notebook, in WhatsApp and in your head is now on one screen.',
            gain: 'In five seconds you know how your day looks and how much you still have to collect.',
          },
          {
            title: 'Your money',
            description:
              'What you collected today and this week, how clients pay you and what’s already paid for the coming days.',
            hint: 'Book or charge something in the demo and watch the numbers change.',
            what:
              'You see what you collected today and over the last 7 days, day by day, and how you get paid: online, cash, card or bank transfer. Plus how much of your upcoming appointments is already paid and what’s still due.',
            why: 'No more guessing whether it was a good week: the numbers update with every payment.',
            gain: 'Decisions backed by data: which service earns the most, which days are slow and how much is coming in next week.',
          },
          {
            title: 'Packages and clients',
            description: 'Sell session packages, see how many each client has left and book on their behalf.',
            hint: 'Sell a package or book for a client.',
            what:
              'You create discounted packages and sell them online or at your front desk. Every client has an account with their visits, what they’ve spent, the sessions they have left and their next appointment.',
            why:
              'You get to know your clients: who comes often, who has one session left and who’s coming for the first time.',
            gain: 'Money up front with every package, and clients who come back because they already paid.',
          },
        ],
        business: 'Demo Studio',
        hourCycle: 'h12',
        today: 'Today',
        tomorrow: 'Tomorrow',
        minutes: (value) => `${value} min`,
        services: ['Relaxing massage', 'Deep tissue massage', 'Hydrating facial', 'Reflexology'],
        packages: ['5 relaxing massages', '3 deep tissue massages', '4 facials'],
        hello: (name) => `Hi, ${name}`,
        bookTitle: 'Book your appointment',
        serviceLabel: 'Service',
        dayLabel: 'Day',
        dayFull: 'Full',
        timeLabel: 'Time',
        takenHint: 'Crossed-out times are already taken.',
        taken: 'taken',
        noTimes: 'No room for this service that day. Try another day.',
        continueTo: (day, time) => `Continue · ${day}, ${time}`,
        pickTime: 'Pick a time',
        confirmTitle: 'Confirm your appointment',
        back: 'Back',
        bookingAs: 'Booking as',
        change: 'Change',
        accountsLabel: 'Test accounts',
        firstVisit: 'First visit',
        visitsCount: (count) => (count === 1 ? '1 visit' : `${count} visits`),
        packageLeft: (name, left) => `${name} · ${left} left`,
        payLabel: 'How do you want to book?',
        payOptions: {
          deposit: '50% deposit',
          full: 'Pay in full',
          buyPackage: 'Buy a package',
          usePackage: 'Use my package',
        },
        depositDetail: (rest) => `You pay the rest (${rest}) at the studio.`,
        fullDetail: 'Show up with nothing left to pay.',
        buyPackageDetail: (name, savings) => `${name}: save ${savings}, and this is your first session.`,
        usePackageDetail: (left, total) => `You have ${left} of ${total} sessions left.`,
        noCharge: 'No charge',
        savedCard: 'Test card •••• 4242',
        payButton: (amount) => `Pay ${amount} and book`,
        usePackageButton: 'Book with my package',
        simulated: 'Simulated payment: nothing is charged.',
        policy: 'Change or cancel for free up to 24 hours before.',
        slotGoneTitle: 'That time is no longer free',
        slotGoneText: 'Someone else booked it or the studio blocked it. Pick another one and you’re set.',
        pickAnother: 'Pick another time',
        doneTitle: (name) => `All set, ${name}!`,
        doneSubtitle: 'Your appointment is booked.',
        donePayment: {
          deposit: (paid, rest) => `You paid ${paid}; the other ${rest} is paid at the studio.`,
          full: (paid) => `You paid ${paid}: nothing left to pay.`,
          buyPackage: (paid, left) => `You paid ${paid} for your package; ${left === 1 ? '1 session' : `${left} sessions`} left.`,
          usePackage: (left) =>
            left === 0
              ? 'You used the last session of your package.'
              : `You used your package; ${left === 1 ? '1 session' : `${left} sessions`} left.`,
        },
        doneReminder: 'You’ll get a WhatsApp reminder the day before.',
        seeAgenda: 'See what the business sees',
        bookAnother: 'Book another appointment',
        agendaTitle: 'Schedule',
        daysLabel: 'Schedule days',
        appointmentsCount: (count) => (count === 1 ? '1 appointment' : `${count} appointments`),
        dayStats: { count: 'Appointments', expected: 'Expected', paid: 'Already paid', pending: 'Still due' },
        withPackageCount: (count) => `${count} with a package`,
        lunch: 'Lunch',
        free: 'Free',
        blockAction: 'Block',
        freeSlot: (time) => `Free at ${time}: block`,
        blocked: 'Blocked',
        blockedSlot: (time) => `Blocked at ${time}: unblock`,
        now: 'Now',
        newBadge: 'New',
        states: {
          done: 'Done',
          noShow: 'No-show',
          package: 'Package',
          paid: 'Paid',
          deposit: 'Deposit',
          unpaid: 'Due',
        },
        detailLabel: 'Appointment details',
        pickAppointment: 'Tap an appointment to see its details, or a free slot to block it.',
        detail: { when: 'Time', price: 'Price', paid: 'Paid', balance: 'Due' },
        reminderSent: 'WhatsApp reminder sent.',
        reminderScheduled: 'The WhatsApp reminder goes out the day before.',
        methodLabel: 'Payment method',
        methods: { online: 'Online', cash: 'Cash', card: 'Card', transfer: 'Transfer' },
        chargeAndClose: (amount) => `Charge ${amount} and close`,
        markDone: 'Mark as done',
        markNoShow: 'No-show',
        cancel: 'Cancel appointment',
        chargeOnDay: 'The rest is collected on the day of the appointment.',
        doneNote: 'Done and paid.',
        noShowNote: (kept) =>
          kept ? `They didn’t show up, but you kept their ${kept} deposit.` : 'They didn’t show up, and there was no deposit.',
        chargedNotice: (amount, method) => `You collected ${amount} (${method}). Appointment closed.`,
        doneNotice: 'Appointment closed.',
        cancelledNotice: (name) => `You canceled ${name}’s appointment: that time can be booked again.`,
        creditNote: (amount) => `Their ${amount} deposit stays as credit on their account.`,
        sessionBackNote: 'The session goes back to their package.',
        blockedNotice: (time) => `You blocked ${time}: nobody can book it now.`,
        unblockedNotice: (time) => `${time} is free again.`,
        moneyTitle: 'Your money',
        moneySubtitle: 'Today and the last 7 days',
        collectedToday: 'Collected today',
        paymentsCount: (count) => (count === 1 ? '1 payment' : `${count} payments`),
        includesDemo: 'Includes what you collected in the demo.',
        missingDemo: 'Book or charge something in the demo and see it here.',
        goToBook: 'Book from the phone',
        last7: 'Last 7 days',
        vsPrevious: 'vs. the previous 7 days',
        pendingTitle: 'Still due on upcoming appointments',
        pendingDetail: (count) => (count === 1 ? 'From 1 appointment' : `From ${count} appointments`),
        paidAheadTitle: 'Already paid up front',
        paidAheadDetail: (count) =>
          count === 0
            ? 'Deposits and online payments'
            : count === 1
              ? 'Plus 1 appointment on a package'
              : `Plus ${count} appointments on a package`,
        chartTitle: 'Collected per day',
        chartAxis: 'Day',
        collected: 'Collected',
        peak: 'Best day',
        showTable: 'Show table',
        showChart: 'Show chart',
        methodsTitle: 'How you get paid',
        methodGroups: { online: 'Online, when booking', cash: 'Cash', cardTransfer: 'Card or transfer' },
        servicesTitle: 'What’s coming, by service',
        bookingsCount: (count) => (count === 1 ? '1 appointment' : `${count} appointments`),
        noShowsNote: (count, kept) =>
          count === 1
            ? `This week 1 client didn’t show up, but their deposit left you ${kept}.`
            : `This week ${count} clients didn’t show up, but their deposits left you ${kept}.`,
        packagesTitle: 'Packages',
        packageSessions: (count) => `${count} sessions`,
        packageSavings: (amount) => `Your client saves ${amount}`,
        soldThisMonth: 'Sold this month',
        sessionsToUse: 'Sessions left to use',
        sellTitle: 'Sell a package at the front desk',
        sellPackage: 'Package',
        sellClient: 'Client',
        sellButton: (amount) => `Charge ${amount}`,
        soldNotice: (name, client, amount, method) => `You sold ${name} to ${client}: ${amount} (${method}).`,
        clientsTitle: 'Clients',
        clientsCount: (count) => `${count} accounts`,
        columns: { client: 'Client', visits: 'Visits', spent: 'Spent', package: 'Package', next: 'Next appointment' },
        sessionsLeft: (count) => `${count} left`,
        noPackage: 'No package',
        noNext: 'None',
        book: 'Book',
        bookFor: (name) => `Book for ${name}`,
      },
      rewards: {
        tab: 'Rewards app',
        windowTitle: 'Demo Café',
        features: {
          audience: 'For cafés, restaurants and shops with regular customers',
          headline: 'Bring your customers back, and make them want to come back',
          summary:
            'A loyalty app for iOS and Android: your customers earn points with every purchase, trade them for rewards and hear about your promotions. It’s a sample project, so you can picture it with your brand.',
          highlights: [
            'Points with every purchase',
            'Redeem with a code at the counter',
            'Promotions straight to their phone',
          ],
        },
        steps: [
          {
            title: 'Points card',
            description:
              'Customers earn points with every purchase and see how close they are to their reward.',
            hint: 'Simulate a purchase to earn points.',
            what:
              'Every purchase adds points to the customer’s card, and a bar shows how far they are from their next reward.',
            why: 'Seeing the reward so close makes people want to come back. And no more paper cards lost in a wallet.',
            gain: 'Customers come back more often, and you finally know who your regulars are.',
          },
          {
            title: 'Redeem rewards',
            description: 'They trade points for rewards with a code they show at the register.',
            hint: 'Redeem an available reward.',
            what:
              'The customer picks a reward and the app gives them a code to show at the counter. The points come off right away.',
            why: 'Redeeming is as easy as showing a phone: no stamps, no slips and no arguments.',
            gain: 'Rewarding your customers doesn’t slow down the line.',
          },
          {
            title: 'Promotions',
            description: 'Alerts and promotions that bring them back more often.',
            hint: 'Simulate a notification.',
            what:
              'You send news and promotions that reach your customers as a notification on their phone, like double points or a birthday treat.',
            why: 'You talk directly to people who already know you and like what you sell.',
            gain: 'You fill slow hours with a well-timed promo, like a 2-for-1 from 5 to 7.',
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
