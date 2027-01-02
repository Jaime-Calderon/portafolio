import type { QuoteContent } from '../types/index.ts'

/** Textos en inglés de la página "Cotizar". Los precios están en pricing.ts. */
export const quote: QuoteContent = {
  open: 'Get a quote',
  title: 'Get a quote for your project',
  description: 'Tell me what you need, step by step. At the end you’ll see how it all came out and what’s next.',
  loading: 'Loading…',

  // ─── Avance y botones ───
  stepOf: (step, total) => `Step ${step} of ${total}`,
  optional: 'Optional',
  previous: 'Back',
  next: 'Next',
  unsure: 'I’m not sure yet',
  submit: 'Send',
  sending: 'Sending…',

  // ─── Paso 1: qué quiere hacer ───
  start: {
    title: 'What do you want to do?',
    hint: 'What I ask next depends on this.',
    options: {
      idea: { label: 'Start from scratch', hint: 'I have the idea and want to make it real' },
      design: { label: 'Build a design I already have', hint: 'I know how it looks, now it has to work' },
      existing: { label: 'Improve something that exists', hint: 'I already have a website, app or system' },
    },
  },

  // ─── Si ya tiene plataforma ───
  review: {
    title: 'Tell me about your platform',
    hint: 'I’ll review it before our video call, and then we’ll see what suits it best.',
    need: {
      label: 'What do you need?',
      placeholder: 'E.g. make it load faster, take payments online, change the design…',
    },
    link: { label: 'Your platform’s link or name', placeholder: 'E.g. yourbusiness.com' },
    warning: 'Don’t write any passwords here. If I need access, we’ll sort it out on the video call.',
  },

  // ─── Si es algo nuevo: el proyecto ───
  project: {
    title: 'Build your project',
    hint: 'Start picking. Your list and your estimate are at the bottom.',
    users: {
      title: 'Who is going to use the platform?',
      owner: { label: 'Owner', hint: 'You, the person in charge' },
      options: {
        employees: { label: 'Employees', hint: 'Your team uses it to work' },
        clients: { label: 'Customers', hint: 'They sign in with their own account' },
      },
    },
    platforms: {
      title: 'Platform',
      hint: 'Where it will be used. You can pick more than one.',
      options: { web: 'Website', ios: 'iOS app', android: 'Android app' },
    },
    domain: {
      title: 'Your website’s address',
      options: {
        basic: { label: 'Basic address', hint: 'E.g. yourbusiness-adfee.web.app' },
        own: { label: 'Your own domain', hint: 'E.g. yourbusiness.com' },
      },
    },
    focuses: {
      title: 'Focus',
      hint: 'What you want it for. You can pick more than one.',
      locked: 'Pick a platform first.',
      options: {
        internal: 'Internal operations',
        admin: 'Administration',
        pos: 'Point of sale',
        loyalty: 'Customer program',
        agenda: 'Bookings',
        store: 'Online store',
        payments: 'Automatic payments',
        other: 'Something else',
      },
      needsClients: 'To use it, check “Customers” above.',
      other: { label: 'What do you need?', placeholder: 'E.g. keep track of my rentals' },
    },
    functions: {
      title: 'Features',
      hint: 'What’s already in and what you can add.',
      locked: 'Pick a focus first.',
      includedLabel: 'Already includes',
      extrasLabel: 'You can add',
      available: (count) => `${count} ${count === 1 ? 'extra' : 'extras'} to add`,
      chosen: (count) => `${count} ${count === 1 ? 'extra' : 'extras'} picked`,
      complete: 'Comes complete',
      included: {
        internal: ['To-dos'],
        admin: ['Income and expenses'],
        pos: ['Counter checkout'],
        loyalty: ['Sign-up', 'History', 'Points'],
        agenda: ['Appointments'],
        store: ['Catalog', 'Cart', 'Orders'],
        payments: ['Card payments', 'Confirmation', 'Refunds'],
      },
      extras: {
        meetings: 'Meetings with minutes',
        prototypes: 'Product tracking',
        inventory: 'Inventory',
        gantt: 'Gantt chart',
        whiteboard: 'Interactive whiteboard',
        reports: 'Reports',
        cashCut: 'End-of-shift cash count',
        reconciliation: 'Check records against what’s actually there',
        kitchen: 'Kitchen orders',
        tables: 'Tables',
        promotions: 'Promotions',
        birthday: 'Birthday gift',
        staffAvailability: 'Availability by employee',
        reminders: 'Reminders',
        recurring: 'Recurring charges',
      },
      loyaltyNote: {
        business: 'Your business signs customers up.',
        clients: 'Each customer has their own account.',
      },
      otherNote: 'I’ll price what you write in the proposal.',
    },
    wishes: {
      title: 'Can’t find what you’re looking for?',
      hint: 'Tell me a feature and we’ll talk about it.',
      label: 'Missing feature',
      placeholder: 'E.g. a WhatsApp report every night',
      focusLabel: 'Which focus is it for?',
      focusNone: 'I’m not sure',
      add: 'Add',
      listLabel: 'Features you asked for',
      remove: (text) => `Remove “${text}”`,
      full: 'That’s five. If there’s anything else, tell me in your message at the end.',
    },
    removed: {
      focuses: (names, count) =>
        `I removed ${names} because ${count === 1 ? 'it needs' : 'they need'} your customers to use the platform.`,
      extras: (names, count) => `I also removed ${count === 1 ? 'its extra' : 'its extras'}: ${names}.`,
      domain: 'I also removed your own domain.',
    },
  },

  // ─── Información que ya tiene ───
  data: {
    question: 'Do you need me to move your current information to the new platform?',
    no: 'No',
    yes: 'Yes',
    which: 'Where do you keep it today?',
    options: {
      sheets: 'Excel or Google Sheets',
      system: 'Another system or app',
      paper: 'Notebook or paper',
      other: 'Other',
    },
    items: {
      sheets: 'Move data from Excel',
      system: 'Move data from another system',
      paper: 'Move data from a notebook',
      other: 'Move other data',
    },
    other: { label: 'Tell me how you keep it', placeholder: 'E.g. WhatsApp messages or photos' },
  },

  // ─── Diseño ───
  look: {
    heading: {
      idea: {
        title: 'Tell me a little more',
        hint: 'Everything here is optional.',
      },
      design: {
        title: 'We’ll start from what you have',
        hint: 'Everything here is optional.',
      },
    },
    picture: 'How do you picture it?',
    style: {
      title: 'What look do you like?',
      options: {
        minimal: { label: 'Clean and simple', hint: 'Lots of space and few colors' },
        colorful: { label: 'Cheerful and colorful', hint: 'Bright colors and round shapes' },
        elegant: { label: 'Elegant and dark', hint: 'Dark backgrounds and fine details' },
        warm: { label: 'Warm and handcrafted', hint: 'Earthy tones, feels close' },
        serious: { label: 'Serious and professional', hint: 'Blues, order and clear data' },
        open: { label: 'You suggest one', hint: 'I don’t know yet or I like several' },
      },
    },
    material: 'Bring any material you want to the video call: logo, photos, texts, colors or examples.',
    notes: {
      idea: {
        label: 'Colors, brands or websites you like',
        placeholder: 'E.g. green and cream, like my coffee shop’s menu',
      },
      design: {
        label: 'A link to your design, or a description',
        placeholder: 'E.g. a Figma, Canva or Drive link',
      },
    },
  },

  // ─── Barra con el rango ───
  total: {
    listLabel: 'Your list',
    empty: 'Your list will build up here.',
    missing: (names) => `You still need to pick a ${names}`,
    missingNames: { platform: 'platform', focus: 'focus' },
    oneTime: 'Estimated one-time payment, MXN',
    to: 'to',
    announce: (min, max) => `Estimated one-time payment: ${min} to ${max} Mexican pesos.`,
    from: 'From',
    announceFrom: (min) => `Estimated one-time payment: from ${min} Mexican pesos.`,
    toQuote: 'To be quoted',
    unsure: 'I’ll give you the range on the video call',
    disclaimer: {
      title: 'This is only an estimate, not a promise.',
      text: 'I’ll confirm the real price and details at the end, on the video call.',
    },
    note: 'The price includes a month of training and support.',
    change: 'Change',
  },
  monthly: {
    title: 'To keep it running well',
    text: 'The price already includes the first month of training and support. After that, I recommend a monthly plan: server and backups, updates and fixes, support and small changes.',
    price: (amount) => `From ${amount} MXN a month starting in the second month, separate from this estimate.`,
  },

  // ─── Tiempo ───
  time: {
    usual: (min, max) => `It usually takes ${min} to ${max} weeks`,
    short: (min, max) => `${min} to ${max} weeks`,
    from: 'Counting from your first payment and from when you give me your material.',
    unknown: 'I’ll tell you how long it takes on the video call',
    sooner: 'Need it sooner? Pick the date',
    anyDate: 'Do you need it by a certain date?',
    extra: 'If it’s less time than usual, we can negotiate it for an extra price, depending on the date.',
    clear: 'Remove date',
    fit: {
      usual: 'That date looks like it fits the usual time. I’ll confirm it in the proposal.',
      rush: 'That’s sooner than usual. We’ll go over the extra price for that date on the video call.',
      unknown: 'Noted. On the video call we’ll see if that date has an extra price.',
    },
    toQuote: (date) => `Delivering it by ${date}`,
  },

  // ─── Negocio y datos ───
  business: {
    title: 'Your business and the timing',
    hint: 'Who it’s for and how long it would take.',
    label: 'What business or project is it for?',
    placeholder: 'E.g. a coffee shop, a clinic, an online store…',
  },
  details: {
    title: 'How can I reach you?',
    hint: 'I’ll reply to this email within 2 business days.',
    name: 'Name',
    email: 'Email',
    phone: 'Phone or WhatsApp',
    message: 'Anything else you’d like to tell me',
    messagePlaceholder: 'Ideas, examples you like, questions…',
  },

  // ─── Resumen ───
  summary: {
    title: 'Here’s what you want',
    hint: 'Look it over and, if it’s right, send it to me.',
    want: 'You want',
    stage: 'Starting point',
    users: 'Who will use it',
    platforms: 'Platform',
    data: 'Move your current information',
    look: 'Design',
    need: 'What you need',
    link: 'Your platform',
    date: 'You need it by',
    cost: 'Cost and time',
    rangeIntro: 'For what you picked, I can give you this estimate right now:',
    included: 'It always includes a month of training and support after delivery, to make sure everything works.',
    toQuote: {
      title: 'To be quoted on the video call',
      also: 'Plus, to be quoted on the video call',
      text: 'I don’t know yet what this would cost. We’ll talk it over on the call and I’ll give you a price.',
    },
    unsure: {
      title: 'I’ll give you the range on the video call',
      text: 'You tell me what you need, with no hurry, and we’ll see what it would cost and how long it would take.',
    },
    review: {
      title: 'First I’ll review what you have',
      text: 'On the video call we’ll see what it’s missing, what it would cost and how long it would take.',
    },
    conditions: 'Conditions',
    estimateCondition:
      'The price and time are only estimates, not a promise. I’ll confirm the real ones on the video call and put them in writing in the proposal.',
    noRangeCondition: 'I’ll confirm the final price in the proposal.',
    thirdPartyCondition: 'There may be third-party costs; I’ll detail them in the proposal.',
    scopeCondition: 'Anything not in the proposal is quoted separately.',
    materialCondition: 'You provide the texts, photos and logo.',
    sheetsCondition: (rows) =>
      `Moving your Excel data covers up to ${rows} tidy rows. Anything beyond that is quoted separately.`,
    supportCondition:
      'The price includes a month of training and support starting at delivery. After that, the platform is in your hands.',
    supportMonthlyCondition: (amount) =>
      `The price includes a month of training and support starting at delivery. After that, the platform is in your hands or on the monthly plan I recommend, from ${amount} MXN.`,
    nextSteps: 'Next steps',
    reviewStep: {
      title: 'I review your platform',
      description: 'I look at it before the call, so we get more out of it.',
    },
  },

  // ─── Errores, gracias y correo de respaldo ───
  errors: {
    platform: 'Pick at least one platform.',
    focus: 'Pick at least one focus.',
    other: 'Tell me in one sentence what you need.',
    data: 'Pick at least one option.',
    dataOther: 'Tell me in one sentence how you keep it.',
    pickOne: 'Pick an option.',
    required: 'This field is required.',
    email: 'Please check your email, something seems to be missing.',
    phone: 'Please check the number, something seems to be missing.',
    date: 'Pick a date from tomorrow on.',
    send: 'It couldn’t be sent. Check your connection and try again, or email it to me: it’s already written.',
  },
  sendByMail: 'Send by email',
  success: {
    title: (name) => `Thank you so much, ${name}!`,
    description: 'I got your project. I’ll write within 2 business days to schedule our video call, to this email:',
    testNote: 'Test on your computer: this wasn’t saved, because Firebase isn’t connected yet.',
    recap: 'Summary',
    labels: {
      business: 'Business',
      project: 'Project',
      data: 'Move your current information',
      cost: 'Estimated price',
      toQuote: 'To be quoted on the video call',
      time: 'Usual time',
      date: 'You need it by',
    },
    later: 'We’ll go over it on the video call',
    prepare: 'For the video call',
    prepareItems: {
      platform: 'Your platform open, so we can look at it together',
      problems: 'Examples of what fails or what you want to change',
      design: 'Your design, even if it isn’t finished',
      today: 'How you do it today: notebook, Excel or an app',
      toQuote: 'Details about what’s still to be quoted',
    },
    demos: 'See demos',
    again: 'Quote another project',
  },
  mail: {
    subject: 'Project from your website',
    unsure: 'I’m not sure yet',
    labels: {
      stage: 'I want to',
      need: 'What I need',
      link: 'My platform',
      users: 'Who will use it',
      platforms: 'Platform',
      focuses: 'Focus',
      wishes: 'Other features',
      data: 'Move my current information',
      estimate: 'Estimated one-time payment',
      monthly: 'Recommended monthly plan',
      look: 'Design',
      business: 'Business or project',
      time: 'Usual time',
      date: 'I need it by',
      name: 'Name',
      email: 'Email',
      phone: 'Phone or WhatsApp',
      message: 'Message',
    },
  },
}
