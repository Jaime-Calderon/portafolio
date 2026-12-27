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

export interface DemoStep {
  title: string
  description: string
  /** Qué puede hacer quien visita en la pantalla de este paso. */
  hint: string
}

interface DemoAppContent {
  /** Nombre en el selector de demos. */
  tab: string
  /** Título de la ventana (en la demo de celular, el nombre de la app). */
  windowTitle: string
  steps: readonly DemoStep[]
}

export interface PosMenuItem {
  /** Identificador fijo: debe ser igual en todos los idiomas. */
  id: string
  name: string
  price: number
}

export interface PosDemoContent extends DemoAppContent {
  tablesLabel: string
  tableName: (table: number) => string
  free: string
  busy: string
  categoriesLabel: string
  categories: readonly { name: string; items: readonly PosMenuItem[] }[]
  lineItem: (quantity: number, item: string) => string
  checkTitle: string
  emptyCheck: string
  addOne: (item: string) => string
  removeOne: (item: string) => string
  subtotal: string
  total: string
  sendToKitchen: string
  inKitchen: string
  paidBadge: string
  newCheck: string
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
  paymentMethod: string
  cash: string
  card: string
  tip: string
  tipOption: (percent: number) => string
  charge: (amount: string) => string
  goToOrder: string
  paidTitle: string
  paidDetail: (amount: string, method: string) => string
  viewReport: string
  salesToday: string
  checks: string
  averageCheck: string
  topSellers: string
  unitsSold: (units: string) => string
  baseSales: number
  baseChecks: number
  topSellersData: readonly { id: string; units: number }[]
  saleIncluded: string
  saleMissing: string
  goToPayment: string
}

export interface ProductionDemoContent extends DemoAppContent {
  /** Áreas de la empresa; etapas y pendientes las indican por su posición en esta lista. */
  areas: readonly string[]
  stages: readonly { name: string; area: number }[]
  /** Columnas del tablero; cada una agrupa etapas por su posición. */
  columns: readonly { name: string; stages: readonly number[] }[]
  orders: readonly { code: string; client: string; product: string; stage: number }[]
  orderLabel: string
  viewAs: string
  currentStage: string
  completeStage: string
  stageCompleted: (stage: string) => string
  notYourTurn: (area: string) => string
  delivered: string
  deliveredDetail: string
  stageDone: string
  stageCurrent: string
  stagePending: string
  warehouseAlert: (count: number) => string
  warehouseOk: string
  materials: readonly { name: string; unit: string; stock: number; min: number; use: number }[]
  minimum: (amount: string) => string
  belowMin: string
  enough: string
  consume: (amount: string) => string
  resetStock: string
  meetingTitle: string
  agendaTitle: string
  agenda: readonly string[]
  tasksTitle: string
  tasks: readonly { text: string; area: number }[]
  tasksDone: (done: number, total: number) => string
  passTo: string
  passedTo: (area: string) => string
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
    /** Formato de números y precios, p. ej. 'es-MX'. */
    locale: string
    apps: {
      pos: PosDemoContent
      production: ProductionDemoContent
      rewards: RewardsDemoContent
    }
  }
}
