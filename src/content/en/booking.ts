import type { BookingDemoContent } from '../types/index.ts'

/** Textos en inglés de la demo "Appointment booking". */
export const booking: BookingDemoContent = {
  // ─── Nombre, presentación y pasos ───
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

  // ─── Negocio, horario, servicios y paquetes ───
  business: 'Demo Studio',
  hourCycle: 'h12',
  today: 'Today',
  tomorrow: 'Tomorrow',
  minutes: (value) => `${value} min`,
  services: ['Relaxing massage', 'Deep tissue massage', 'Hydrating facial', 'Reflexology'],
  packages: ['5 relaxing massages', '3 deep tissue massages', '4 facials'],

  // ─── Celular: reservar ───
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

  // ─── Celular: pagar y apartar ───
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

  // ─── Agenda ───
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

  // ─── Tu dinero ───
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

  // ─── Paquetes y clientes ───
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
}
