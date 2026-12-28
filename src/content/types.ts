/**
 * Forma que deben tener los diccionarios de cada idioma (es.ts, en.ts).
 * Si agregas un campo aquí, TypeScript te pedirá llenarlo en ambos idiomas.
 */

/** Idiomas disponibles. */
export type Language = 'es' | 'en'

/** Preferencia de tema que se guarda en el navegador. */
export type ThemePreference = 'light' | 'dark' | 'system'

/** Secciones que aparecen en el menú (el inicio se enlaza desde el logo). */
export type NavKey = 'about' | 'services' | 'projects' | 'process' | 'profile' | 'contact'

/** Íconos disponibles para servicios y pasos del proceso. */
export type ServiceIcon = 'web' | 'ios' | 'android' | 'loyalty'
export type ProcessIcon = 'call' | 'proposal' | 'build' | 'delivery'

/** Encabezado común a todas las secciones. */
export interface SectionHeading {
  /** Etiqueta pequeña sobre el título. */
  eyebrow: string
  title: string
  description: string
}

export interface ServiceItem {
  icon: ServiceIcon
  title: string
  description: string
  /** Etiquetas cortas (tecnologías). Puede ser una lista vacía. */
  tags: readonly string[]
}

export interface ProjectItem {
  title: string
  description: string
  tech: readonly string[]
  /** Demo interactiva que abre la tarjeta (tiene prioridad sobre `url`). */
  demo?: DemoId
  /** Enlace público. Sin `demo` ni `url`, la tarjeta se muestra como proyecto privado. */
  url?: string
  /** Etiqueta opcional sobre la portada, p. ej. "Destacado". */
  badge?: string
}

/** Demos interactivas de los proyectos: versiones rápidas con datos ficticios. */
export type DemoId = 'pos' | 'production' | 'rewards'

/** Pestañas de cada demo: la app simulada o sus características explicadas. */
export type DemoView = 'demo' | 'features'

export interface DemoStep {
  title: string
  description: string
  /** Qué puede hacer quien visita en la pantalla de este paso. */
  hint: string
  /** Pestaña "Características": lo que pasa en esta pantalla… */
  what: string
  /** …por qué está bueno… */
  why: string
  /** …y qué gana un negocio que lo usa. */
  gain: string
}

/** Presentación de una app en la pestaña "Características". */
export interface DemoFeaturesContent {
  /** Para quién es, p. ej. "Para restaurantes, cafeterías y bares". */
  audience: string
  headline: string
  summary: string
  /** Frases cortas que se muestran como etiquetas. */
  highlights: readonly string[]
}

interface DemoAppContent {
  /** Nombre en el selector de demos. */
  tab: string
  /** Título de la ventana (en la demo de celular, el nombre de la app). */
  windowTitle: string
  features: DemoFeaturesContent
  steps: readonly DemoStep[]
}

export interface PosMenuItem {
  /** Identificador fijo: debe ser igual en todos los idiomas. */
  id: string
  name: string
  price: number
}

/** Formas de pago del punto de venta. */
export type PosPaymentMethod = 'cash' | 'card' | 'transfer'

/** Periodos de las estadísticas del punto de venta (los números están en demo-data.ts). */
export type PosStatsPeriod = 'shift' | 'week' | 'month'

export type CashMovementType = 'in' | 'out'

export interface PosDemoContent extends DemoAppContent {
  // Mesas y pedido
  tablesLabel: string
  tableName: (table: number) => string
  free: string
  busy: string
  categoriesLabel: string
  categories: readonly { name: string; items: readonly PosMenuItem[] }[]
  lineItem: (quantity: number, item: string) => string
  checkTitle: string
  emptyCheck: string
  removeOne: (item: string) => string
  guestsLabel: string
  addGuest: string
  removeGuest: string
  subtotal: string
  total: string
  sendToKitchen: string
  inKitchen: string
  paidBadge: string
  newCheck: string

  // Cocina
  kitchenTitle: string
  justNow: string
  minutesAgo: (minutes: number) => string
  markReady: string
  ready: string
  notSent: string
  sendNow: string
  /** Comandas de otras mesas; los platillos se refieren por su `id` del menú. */
  otherTickets: readonly {
    table: number
    minutes: number
    items: readonly { id: string; quantity: number }[]
  }[]

  // Cobro
  paymentMethod: string
  methods: Record<PosPaymentMethod, string>
  tip: string
  tipOption: (percent: number) => string
  received: string
  exact: string
  changeDue: (amount: string) => string
  charge: (amount: string) => string
  goToOrder: string
  paidTitle: string
  paidDetail: (amount: string, method: string) => string
  viewShiftCut: string

  // Corte de caja (como el de Finanzas: se calcula en vivo y se congela al cerrar el turno)
  shiftOpen: string
  shiftClosed: string
  live: string
  /** Hora de apertura ya escrita como se lee en el idioma (13:00, 1:00 PM). */
  openingTime: string
  openedBy: string
  openedAt: (time: string, person: string, cash: string) => string
  netTotal: string
  netTotalDetail: (sales: string, outs: string, ins: string) => string
  sales: string
  ordersPaid: string
  cancelled: (count: number) => string
  averageTicket: string
  tips: string
  guests: string
  perGuest: (amount: string) => string
  discounts: string
  byMethod: string
  drawerTitle: string
  openingCash: string
  cashSales: string
  cashIn: string
  cashOut: string
  expectedCash: string
  countedCash: string
  countPlaceholder: string
  countForMe: string
  difference: string
  balanced: string
  over: (amount: string) => string
  short: (amount: string) => string
  movementsTitle: string
  movementTypes: Record<CashMovementType, string>
  amountLabel: string
  conceptLabel: string
  conceptPlaceholder: string
  addMovement: string
  /** Movimientos que ya tenía el turno. */
  baseMovements: readonly { type: CashMovementType; amount: number; concept: string; by: string }[]
  you: string
  logTitle: string
  /** Bitácora que ya tenía el turno (lo que haces en la demo se agrega arriba). */
  baseLog: readonly { time: string; text: string }[]
  logSent: (table: string) => string
  logPaid: (table: string, amount: string, method: string) => string
  logMovement: (type: string, amount: string, concept: string) => string
  logClosed: (difference: string) => string
  closeShift: string
  closeNeedsCount: string
  reopenShift: string
  whatsappTitle: string
  whatsappHeader: string
  whatsappOrders: (paid: number, cancelled: number, ticket: string) => string

  // Estadísticas
  periodsLabel: string
  periods: Record<PosStatsPeriod, { label: string; previous: string; chartTitle: string; axis: string }>
  hourLabel: (hour: number) => string
  /** Lunes a domingo, abreviados. */
  weekdays: readonly string[]
  weekLabel: (week: number) => string
  showTable: string
  showChart: string
  peak: string
  includesDemo: string
  missingDemo: string
  goToPayment: string
  productsTitle: string
  productColumns: { product: string; pieces: string; revenue: string; share: string }
  sortBy: string
  sortOptions: { pieces: string; revenue: string }
  waitersTitle: string
  waiterName: (index: number) => string
  checksCount: (count: string) => string
  insightsTitle: string
  /** Recibe la hora (turno), el día de 0 = lunes a 6 = domingo (semana) o la semana (mes). */
  insightPeak: Record<PosStatsPeriod, (key: number, amount: string) => string>
  insightStar: (name: string, share: string) => string
  insightEarner: (name: string, amount: string) => string
  insightStarEarner: (name: string, amount: string) => string
  insightLow: (name: string, pieces: string) => string
  pdfTitle: string
  pdfOptions: readonly string[]
  pdfNote: string
}

/** Estado de un pedido en producción (además de la etapa en la que va). */
export type ProductionStatus = 'onTrack' | 'atRisk' | 'late' | 'paused'

export interface ProductionOrder {
  code: string
  client: string
  product: string
  /** Posición en `stages` de la etapa actual. */
  stage: number
  status: ProductionStatus
  due: string
  /** Posición en `pauseReasons`, solo para pedidos en pausa. */
  pauseReason?: number
}

export interface ProductionMaterial {
  name: string
  unit: string
  min: number
  /** Cuánto se gasta con el botón "Usar". */
  use: number
  /** Del más antiguo al más nuevo: se consume primero el más antiguo. */
  lots: readonly { code: string; received: string; quantity: number }[]
}

export interface ProductionTask {
  text: string
  /** Posición en `areas` del responsable. */
  area: number
  due: string
  overdue: boolean
  /** Viene de la junta anterior. */
  carried: boolean
}

export interface ProductionDemoContent extends DemoAppContent {
  /** Áreas de la empresa; etapas y pendientes las indican por su posición en esta lista. */
  areas: readonly string[]
  stages: readonly { name: string; area: number }[]
  /** Columnas del tablero; cada una agrupa etapas por su posición. */
  columns: readonly { name: string; stages: readonly number[] }[]

  // Tablero y estados
  statuses: Record<ProductionStatus | 'delivered', string>
  statusFilterLabel: string
  allOrders: string
  orders: readonly ProductionOrder[]
  dueOn: (date: string) => string
  emptyColumn: string

  // Seguimiento por etapas
  orderLabel: string
  viewAs: string
  currentStage: string
  completeStage: string
  stageCompleted: (stage: string) => string
  notYourTurn: (area: string) => string
  deliveredDetail: string
  stageDone: string
  stageCurrent: string
  stagePending: string
  pause: string
  resume: string
  pauseReasonLabel: string
  pauseReasons: readonly string[]
  pausedNotice: (reason: string) => string
  resumedNotice: string
  pausedHint: string
  historyTitle: string
  historyCompleted: (area: string, stage: string) => string
  historyPaused: (area: string, reason: string) => string
  historyResumed: (area: string) => string
  daysAgo: (days: number) => string
  now: string

  // Almacén
  warehouseAlert: (count: number) => string
  warehouseOk: string
  materials: readonly ProductionMaterial[]
  lotsLabel: string
  minimum: (amount: string) => string
  belowMin: string
  enough: string
  consume: (amount: string) => string
  fifoUsed: (amount: string, lots: readonly string[]) => string
  requestPurchase: string
  purchaseRequested: string
  purchaseNotice: (material: string) => string
  /** Pendiente que se crea para Compras al pedir un material. */
  purchaseTask: (material: string) => string
  resetStock: string

  // Bases de datos
  databasesLabel: string
  databases: readonly { name: string; columns: readonly string[]; rows: readonly (readonly string[])[] }[]
  /** Tabla de materiales: sus filas salen del almacén. */
  materialsTable: { name: string; columns: readonly string[] }
  searchLabel: string
  searchPlaceholder: (table: string) => string
  recordsCount: (count: number) => string
  noResults: string
  newRecord: string
  newRecordLabel: string
  save: string
  recordAdded: (name: string) => string
  materialsAuto: string

  // Junta y minuta
  meetingTitle: string
  meetingDate: string
  attendeesTitle: string
  present: string
  absent: string
  attendance: (present: number, total: number) => string
  /** Áreas (por posición) que empiezan ausentes. */
  initialAbsent: readonly number[]
  agendaTitle: string
  agenda: readonly string[]
  agreementsTitle: string
  agreements: readonly string[]
  agreementLabel: string
  agreementPlaceholder: string
  addAgreement: string
  generateMinute: string
  minuteTitle: (date: string) => string
  minuteAttendees: string
  minuteAbsent: string
  minuteAgenda: string
  minuteAgreements: string
  minuteTasks: string
  minuteTaskLine: (text: string, area: string, due: string, done: boolean) => string
  covered: string
  notCovered: string
  copyMinute: string
  copied: string
  previousMeetingsTitle: string
  previousMeetings: readonly { date: string; summary: string }[]

  // Pendientes
  tasksTitle: string
  tasks: readonly ProductionTask[]
  tasksDone: (done: number, total: number) => string
  overdueCount: (count: number) => string
  filterAll: string
  passTo: string
  passedTo: (area: string) => string
  overdueLabel: string
  carriedLabel: string
  dueLabel: (date: string) => string
  newTaskLabel: string
  newTaskPlaceholder: string
  newTaskArea: string
  newTaskDue: string
  /** Fechas para los pendientes nuevos. */
  dueOptions: readonly string[]
  addTask: string
  taskAdded: (area: string) => string
  closeMeeting: string
  meetingClosed: (open: number, date: string) => string
  nextMeetingDate: string
  meetingClosedBadge: string
}

export interface RewardsDemoContent extends DemoAppContent {
  /** Pestañas de la barra inferior del celular (una por paso). */
  tabs: readonly string[]
  customer: string
  greeting: (name: string) => string
  level: string
  points: string
  initialPoints: number
  purchasePoints: number
  simulatePurchase: (points: number) => string
  pointsAdded: (points: number) => string
  toNextReward: (points: string, reward: string) => string
  rewardReady: string
  rewardsTitle: string
  rewardItems: readonly { name: string; cost: number }[]
  redeem: string
  missing: (points: string) => string
  codeTitle: string
  codeHint: string
  done: string
  redeemed: (reward: string) => string
  promosTitle: string
  promos: readonly { title: string; detail: string }[]
  simulateNotification: string
  notificationTitle: string
  notificationBody: string
  now: string
}

export interface ProcessStep {
  icon: ProcessIcon
  title: string
  description: string
}

export interface EducationItem {
  degree: string
  /** Déjalo vacío ('') para ocultarlo. */
  institution: string
  status: string
  /** Resumen breve. Déjalo vacío ('') para ocultarlo. */
  description: string
}

export interface ExperienceItem {
  role: string
  period: string
  description: string
}

export interface SkillGroup {
  category: string
  items: readonly string[]
}

export interface CertificationItem {
  title: string
  detail: string
}

export interface Content {
  /** Título de la pestaña y descripción para buscadores. */
  meta: { title: string; description: string }
  /** Textos para lectores de pantalla (no siempre visibles). */
  a11y: {
    skipToContent: string
    mainNav: string
    openMenu: string
    closeMenu: string
    homeLink: string
    opensInNewTab: string
  }
  nav: Record<NavKey, string>
  controls: {
    languageLabel: string
    themeLabel: string
    themeOptions: Record<ThemePreference, string>
  }
  hero: {
    greeting: string
    tagline: string
    ctaProjects: string
    ctaServices: string
    ctaCv: string
    /** Aviso que aparece si el PDF del CV todavía no existe. */
    cvUnavailable: string
  }
  about: SectionHeading & {
    locationLabel: string
    location: string
    languagesLabel: string
    servicesLabel: string
    servicesLink: string
  }
  services: SectionHeading & {
    items: readonly ServiceItem[]
  }
  projects: SectionHeading & {
    items: readonly ProjectItem[]
    techLabel: string
    viewProject: string
    viewDemo: string
    /** Nota que muestran las tarjetas sin demo ni enlace público. */
    privateProject: string
    githubCta: string
  }
  process: SectionHeading & {
    stepLabel: string
    steps: readonly ProcessStep[]
  }
  profile: SectionHeading & {
    education: { title: string; items: readonly EducationItem[] }
    experience: { title: string; items: readonly ExperienceItem[] }
    skills: { title: string; groups: readonly SkillGroup[] }
    certifications: { title: string; items: readonly CertificationItem[] }
  }
  contact: SectionHeading & {
    emailLabel: string
    emailCta: string
    copyCta: string
    copied: string
    /** Espacio reservado para el formulario guiado (TODO). */
    form: { badge: string; title: string; description: string }
  }
  footer: {
    /** Recibe el año actual. */
    copyright: (year: number) => string
    backToTop: string
    githubLabel: string
    emailLabel: string
  }
  /** Pantalla de demos interactivas (se abre desde las tarjetas de proyectos). */
  demos: {
    title: string
    description: string
    fakeData: string
    back: string
    appsLabel: string
    stepsLabel: string
    prev: string
    next: string
    nextApp: (name: string) => string
    loading: string
    /** Pestañas "Demo" y "Características" de cada app. */
    viewsLabel: string
    views: Record<DemoView, string>
    whatLabel: string
    whyLabel: string
    gainLabel: string
    tryStep: string
    /** Invitación al final de las características. */
    cta: { title: string; description: string; contact: string; tryDemo: string }
    /** Pie de la pantalla de demos; recibe el año actual. */
    legal: (year: number) => string
    /** Formato de números y precios, p. ej. 'es-MX'. */
    locale: string
    apps: {
      pos: PosDemoContent
      production: ProductionDemoContent
      rewards: RewardsDemoContent
    }
  }
}
