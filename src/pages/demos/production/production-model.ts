import type { ProductionDemoContent, ProductionStatus } from '../../../content/index.ts'

/** Estado que se muestra en el tablero: el del pedido o "entregado" si ya pasó todas las etapas. */
export type BoardStatus = ProductionStatus | 'delivered'

export const boardStatuses: readonly BoardStatus[] = ['onTrack', 'atRisk', 'late', 'paused', 'delivered']

/** Área que recibe las solicitudes de compra del almacén (posición en `areas`). */
export const PURCHASING_AREA = 2

/** Eventos de la bitácora de un pedido; el texto se arma al mostrarlos, en el idioma activo. */
export type HistoryEvent =
  | { kind: 'completed'; stage: number; area: number }
  | { kind: 'paused'; area: number; reason: number }
  | { kind: 'resumed'; area: number }

/**
 * Un pendiente de la junta. Los que vienen del contenido se guardan por posición
 * para que cambien de idioma; los nuevos guardan el texto tal como se escribió.
 */
export interface TaskItem {
  id: string
  /** Posición en `tasks` del contenido. */
  source?: number
  /** Material pedido desde el almacén (pendiente para Compras). */
  material?: number
  text?: string
  area: number
  /** Posición en `dueOptions`, para los pendientes nuevos. */
  dueIndex?: number
  done: boolean
}

export function initialTasks(t: ProductionDemoContent): TaskItem[] {
  return t.tasks.map((task, index) => ({ id: `task-${index}`, source: index, area: task.area, done: false }))
}

export function taskText(t: ProductionDemoContent, task: TaskItem) {
  if (task.source !== undefined) return t.tasks[task.source]?.text ?? ''
  if (task.material !== undefined) return t.purchaseTask(t.materials[task.material]?.name ?? '')
  return task.text ?? ''
}

export function taskDue(t: ProductionDemoContent, task: TaskItem) {
  if (task.source !== undefined) return t.tasks[task.source]?.due ?? ''
  return t.dueOptions[task.dueIndex ?? 0] ?? ''
}

export function taskOverdue(t: ProductionDemoContent, task: TaskItem) {
  return !task.done && task.source !== undefined && (t.tasks[task.source]?.overdue ?? false)
}

export function taskCarried(t: ProductionDemoContent, task: TaskItem) {
  return task.source !== undefined && (t.tasks[task.source]?.carried ?? false)
}

/** Existencias por lote de cada material, tal como vienen en el contenido. */
export function initialLots(t: ProductionDemoContent) {
  return t.materials.map((material) => material.lots.map((lot) => lot.quantity))
}

export function sum(values: readonly number[]) {
  return values.reduce((total, value) => total + value, 0)
}

/** Para buscar sin importar mayúsculas ni acentos: "Querétaro" = "queretaro". */
export function normalize(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}
