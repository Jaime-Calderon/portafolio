import {
  pricing,
  type ContactStage,
  type DataSource,
  type DateFit,
  type PricedFocus,
  type QuoteDomain,
  type QuoteExtra,
  type QuoteFocus,
  type QuoteMissing,
  type QuotePlatform,
  type QuotePrepare,
  type QuoteStyle,
  type QuoteUser,
  type QuoteWish,
} from '../../content/index.ts'

/**
 * Reglas y cálculo de la página "Cotizar", sin nada de pantalla.
 * Cada cambio devuelve la selección nueva y lo que tuvo que quitar, para avisarlo.
 */

// ─── Pasos y respuestas ───

export type QuoteStep = 'start' | 'project' | 'look' | 'review' | 'business' | 'details' | 'summary'

const newSteps: readonly QuoteStep[] = ['start', 'project', 'look', 'business', 'details', 'summary']
const reviewSteps: readonly QuoteStep[] = ['start', 'review', 'business', 'details', 'summary']

/** Quien ya tiene plataforma no elige funciones: cuenta qué necesita y se revisa antes de cotizar. */
export function stepsFor(stage: ContactStage | null): readonly QuoteStep[] {
  return stage === 'existing' ? reviewSteps : newSteps
}

/** Si necesita que pase su información actual, y en qué la tiene. */
export interface DataTransfer {
  /** null si no contestó. */
  needed: boolean | null
  sources: readonly DataSource[]
  /** Lo que se escribió en "Otro"; solo cuenta si está elegido. */
  other: string
}

/** Todo lo que se contesta fuera de la selección del proyecto. */
export interface Answers {
  stage: ContactStage | null
  /** Solo si ya tiene plataforma. */
  need: string
  link: string
  /** Se pregunta en los dos caminos. */
  data: DataTransfer
  /** Solo si es algo nuevo. */
  style: QuoteStyle | null
  notes: string
  business: string
  /** Fecha en que lo necesita, como 2027-01-15; vacía si le sirve el tiempo normal. */
  neededBy: string
  name: string
  email: string
  /** Opcional: teléfono o WhatsApp. */
  phone: string
  message: string
}

export const emptyAnswers: Answers = {
  stage: null,
  need: '',
  link: '',
  data: { needed: null, sources: [], other: '' },
  style: null,
  notes: '',
  business: '',
  neededBy: '',
  name: '',
  email: '',
  phone: '',
  message: '',
}

// ─── Opciones en orden y límites ───

export const stageOrder: readonly ContactStage[] = ['idea', 'design', 'existing']
export const styleOrder: readonly QuoteStyle[] = ['minimal', 'colorful', 'elegant', 'warm', 'serious', 'open']

export const dataSourceOrder: readonly DataSource[] = ['sheets', 'system', 'paper', 'other']

export const userOrder: readonly QuoteUser[] = ['employees', 'clients']
export const platformOrder: readonly QuotePlatform[] = ['web', 'ios', 'android']
export const pricedFocusOrder: readonly PricedFocus[] = [
  'internal',
  'admin',
  'pos',
  'loyalty',
  'agenda',
  'store',
  'payments',
]
export const focusOrder: readonly QuoteFocus[] = [...pricedFocusOrder, 'other']

/** Enfoques que solo sirven si la plataforma la usan clientes. */
const clientOnly: readonly QuoteFocus[] = ['store', 'payments']

/** Los mismos máximos que revisa firestore.rules. */
export const wishLimits = { count: 5, text: 120 }
export const limits = { need: 1000, link: 200, dataOther: 120, notes: 300, business: 120, name: 80, email: 120, phone: 25, message: 2000 }

// ─── Selección ───

export interface Selection {
  /** Además del dueño, que siempre está. */
  users: readonly QuoteUser[]
  platforms: readonly QuotePlatform[]
  /** Solo cuenta si se eligió la página web. */
  domain: QuoteDomain
  focuses: readonly QuoteFocus[]
  extras: readonly QuoteExtra[]
  /** Lo que se escribió en "Otro"; solo cuenta si ese enfoque está elegido. */
  other: string
  wishes: readonly QuoteWish[]
}

export const emptySelection: Selection = {
  users: [],
  platforms: [],
  domain: 'basic',
  focuses: [],
  extras: [],
  other: '',
  wishes: [],
}

export const emptyWish: QuoteWish = { text: '', focus: 'none' }

/** Lo que un cambio quitó de rebote. */
export interface Removed {
  focuses: readonly QuoteFocus[]
  extras: readonly QuoteExtra[]
  domain: boolean
}

export interface Change {
  selection: Selection
  /** null si el cambio no quitó nada más. */
  removed: Removed | null
}

export function isFocusAvailable(focus: QuoteFocus, users: readonly QuoteUser[]): boolean {
  return users.includes('clients') || !clientOnly.includes(focus)
}

/** Agrega o quita un valor y deja la lista en el orden de la página. */
function toggle<T>(list: readonly T[], value: T, order: readonly T[]): T[] {
  return order.filter((item) => (item === value ? !list.includes(value) : list.includes(item)))
}

const extraOrder: readonly QuoteExtra[] = pricedFocusOrder.flatMap((focus) =>
  pricing.focuses[focus].extras.map((extra) => extra.id),
)

/** Extras elegidos que pertenecen a un enfoque. */
export function extrasOf(focus: QuoteFocus, extras: readonly QuoteExtra[]): QuoteExtra[] {
  if (focus === 'other') return []
  return pricing.focuses[focus].extras.map((extra) => extra.id).filter((id) => extras.includes(id))
}

/** Quita enfoques junto con sus extras. */
function dropFocuses(selection: Selection, dropped: readonly QuoteFocus[]) {
  const extras = dropped.flatMap((focus) => extrasOf(focus, selection.extras))
  return {
    extras,
    selection: {
      ...selection,
      focuses: selection.focuses.filter((focus) => !dropped.includes(focus)),
      extras: selection.extras.filter((extra) => !extras.includes(extra)),
    },
  }
}

export function toggleUser(selection: Selection, user: QuoteUser): Change {
  const users = toggle(selection.users, user, userOrder)
  const focuses = selection.focuses.filter((focus) => !isFocusAvailable(focus, users))
  const dropped = dropFocuses({ ...selection, users }, focuses)
  return {
    selection: dropped.selection,
    removed: focuses.length > 0 ? { focuses, extras: dropped.extras, domain: false } : null,
  }
}

export function togglePlatform(selection: Selection, platform: QuotePlatform): Change {
  const platforms = toggle(selection.platforms, platform, platformOrder)
  const losesDomain = !platforms.includes('web') && selection.domain === 'own'
  return {
    selection: { ...selection, platforms, domain: losesDomain ? 'basic' : selection.domain },
    removed: losesDomain ? { focuses: [], extras: [], domain: true } : null,
  }
}

export function toggleFocus(selection: Selection, focus: QuoteFocus): Change {
  if (!selection.focuses.includes(focus)) {
    if (!isFocusAvailable(focus, selection.users)) return { selection, removed: null }
    return {
      selection: { ...selection, focuses: toggle(selection.focuses, focus, focusOrder) },
      removed: null,
    }
  }
  const dropped = dropFocuses(selection, [focus])
  return {
    selection: dropped.selection,
    removed: dropped.extras.length > 0 ? { focuses: [], extras: dropped.extras, domain: false } : null,
  }
}

export function toggleExtra(selection: Selection, extra: QuoteExtra): Selection {
  return { ...selection, extras: toggle(selection.extras, extra, extraOrder) }
}

/** Agrega una función pedida con palabras; ignora textos vacíos y lo que pase del máximo. */
export function addWish(selection: Selection, wish: QuoteWish): Selection {
  const text = wish.text.trim()
  if (!text || selection.wishes.length >= wishLimits.count) return selection
  return { ...selection, wishes: [...selection.wishes, { ...wish, text }] }
}

export function removeWish(selection: Selection, index: number): Selection {
  return { ...selection, wishes: selection.wishes.filter((_, position) => position !== index) }
}

// ─── Información que ya tiene ───

/** Contesta si la necesita. Con "No" se borra lo que había elegido. */
export function answerData(data: DataTransfer, needed: boolean): DataTransfer {
  return needed ? { ...data, needed } : { needed, sources: [], other: '' }
}

export function toggleDataSource(data: DataTransfer, source: DataSource): DataTransfer {
  return { ...data, sources: toggle(data.sources, source, dataSourceOrder) }
}

/** Lo que se cotiza aparte: lo que no tiene precio fijo o, si no hay rango, todo. */
export function dataToQuote(sources: readonly DataSource[], isRange: boolean): DataSource[] {
  return sources.filter((source) => !isRange || pricing.dataTransfer[source] === null)
}

// ─── Cálculo ───

/** Semanas de trabajo, desde el anticipo y la entrega del material. */
export interface Weeks {
  min: number
  max: number
}

export interface Quote {
  /** incomplete = falta elegir algo, quote = solo "Otro" (por cotizar), range = ya hay rango. */
  status: 'incomplete' | 'quote' | 'range'
  missing: readonly QuoteMissing[]
  /** Suma exacta de lo que sí tiene precio. No se muestra: llega solo en el mensaje. */
  total: number
  /** El rango que se ve: redondeado y con los topes de `pricing.shownLimit`; 0 si todavía no hay. */
  min: number
  max: number
  /** El mismo rango sin topes. Tampoco se muestra: llega solo en el mensaje. */
  realMin: number
  realMax: number
  /** Mensualidad recomendada, aparte del rango; 0 si no aplica. */
  monthly: number
  /** Lo que normalmente tarda, con los topes de `pricing.shownWeeks`; null si no hay rango. */
  weeks: Weeks | null
  /** El mismo tiempo sin topes. No se muestra: llega solo en el mensaje. */
  realWeeks: Weeks | null
}

const roundToStep = (value: number) => Math.round(value / pricing.step) * pricing.step

const hasApp = (selection: Selection) =>
  selection.platforms.includes('ios') || selection.platforms.includes('android')

function sumOf(selection: Selection): number {
  const { access, platforms, sizes, focuses } = pricing
  const accessPrice = selection.users.includes('clients')
    ? access.clients
    : selection.users.includes('employees')
      ? access.employees
      : access.owner

  const web = selection.platforms.includes('web')
    ? platforms.web + (selection.domain === 'own' ? platforms.ownDomain : 0)
    : 0
  const appCount = selection.platforms.filter((platform) => platform !== 'web').length
  const apps = (appCount > 0 ? platforms.firstApp : 0) + (appCount > 1 ? platforms.secondApp : 0)

  let functions = 0
  for (const focus of selection.focuses) {
    if (focus === 'other') continue
    functions += focuses[focus].min
    for (const extra of focuses[focus].extras) {
      if (selection.extras.includes(extra.id)) functions += sizes[extra.size]
    }
  }
  return accessPrice + web + apps + functions
}

/** El tiempo crece con el precio. Siempre es un rango, aunque las dos puntas caigan en la misma semana. */
function weeksOf(min: number, max: number): Weeks {
  const first = Math.ceil(min / pricing.pricePerWeek)
  return { min: first, max: Math.max(first + 1, Math.ceil(max / pricing.pricePerWeek)) }
}

/** `sources` es la información que quiere pasar: lo que tiene precio fijo se suma solo si hay rango. */
export function getQuote(selection: Selection, sources: readonly DataSource[] = []): Quote {
  const missing: QuoteMissing[] = []
  if (selection.platforms.length === 0) missing.push('platform')
  if (selection.focuses.length === 0) missing.push('focus')

  const onlyOther = selection.focuses.every((focus) => focus === 'other')
  const status = missing.length > 0 ? 'incomplete' : onlyOther ? 'quote' : 'range'
  const data =
    status === 'range' ? sources.reduce((sum, source) => sum + (pricing.dataTransfer[source] ?? 0), 0) : 0
  const total = Math.round((sumOf(selection) + data) * pricing.factor)
  const realMin = status === 'range' ? roundToStep(total) : 0
  const realMax = status === 'range' ? roundToStep(total * pricing.rangeSpread) : 0
  const realWeeks = status === 'range' ? weeksOf(realMin, realMax) : null
  return {
    status,
    missing,
    total,
    min: Math.min(realMin, pricing.shownLimit.min),
    max: Math.min(realMax, pricing.shownLimit.max),
    realMin,
    realMax,
    monthly: selection.users.includes('clients') || hasApp(selection) ? pricing.monthly : 0,
    weeks: realWeeks && {
      min: Math.min(realWeeks.min, pricing.shownWeeks.min),
      max: Math.min(realWeeks.max, pricing.shownWeeks.max),
    },
    realWeeks,
  }
}

/** Dominio propio, tiendas de apps y cobro con tarjeta tienen costos que cobran otras empresas. */
export function hasThirdPartyCosts(selection: Selection): boolean {
  const ownDomain = selection.platforms.includes('web') && selection.domain === 'own'
  return ownDomain || hasApp(selection) || selection.focuses.includes('payments')
}

// ─── Fecha ───

/** Un día contado desde hoy, como lo escribe el campo de fecha: 2027-01-15. */
function dayFrom(today: Date, days: number): string {
  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + days)
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`
}

/** La primera fecha que se puede pedir: mañana. */
export const minDate = (today = new Date()): string => dayFrom(today, 1)

/** Compara la fecha que pidió con lo más que tarda normalmente. */
export function fitOf(neededBy: string, weeks: Weeks | null, today = new Date()): DateFit | 'none' {
  if (!neededBy) return 'none'
  if (!weeks) return 'unknown'
  return neededBy < dayFrom(today, weeks.max * 7) ? 'rush' : 'usual'
}

// ─── Para la videollamada ───

/** Qué más conviene que la persona tenga listo, además de su material. */
export function toPrepare({ stage }: Answers, hasToQuote: boolean): QuotePrepare[] {
  if (stage === 'existing') return ['platform', 'problems']
  const items: QuotePrepare[] = stage === 'design' ? ['design', 'today'] : ['today']
  return hasToQuote ? [...items, 'toQuote'] : items
}
