import type { DemoAppContent } from './demos.ts'

/** Forma de los textos de la demo "Seguimiento de producción". Cada bloque es una pantalla o una parte de ella. */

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
  // ─── Áreas, etapas y columnas del tablero ───
  /** Áreas de la empresa; etapas y pendientes las indican por su posición en esta lista. */
  areas: readonly string[]
  stages: readonly { name: string; area: number }[]
  /** Columnas del tablero; cada una agrupa etapas por su posición. */
  columns: readonly { name: string; stages: readonly number[] }[]

  // ─── Tablero y estados ───
  statuses: Record<ProductionStatus | 'delivered', string>
  statusFilterLabel: string
  allOrders: string
  orders: readonly ProductionOrder[]
  dueOn: (date: string) => string
  emptyColumn: string

  // ─── Seguimiento por etapas ───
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

  // ─── Almacén ───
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

  // ─── Bases de datos ───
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

  // ─── Junta y minuta ───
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

  // ─── Pendientes ───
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
