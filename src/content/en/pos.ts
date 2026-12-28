import type { PosDemoContent } from '../types/index.ts'

/** Textos en inglés de la demo "Point of sale". */
export const pos: PosDemoContent = {
  // ─── Nombre, presentación y pasos ───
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

  // ─── Mesas y pedido ───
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

  // ─── Cocina ───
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

  // ─── Cobro ───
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

  // ─── Corte de caja ───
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

  // ─── Estadísticas ───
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
}
