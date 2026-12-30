import type { QuoteContent } from '../../content/index.ts'
import type { ContactMessage } from '../../lib/firebase.ts'
import { minDate, type Answers, type Quote, type QuoteStep, type Selection } from './quote-model.ts'

/** Revisa cada paso antes de avanzar y arma el mensaje que se guarda en Firestore. */

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
/** Con lada o sin ella: "55 1234 5678", "+52 (55) 1234-5678"… */
const phonePattern = /^(?=(?:\D*\d){8})[0-9+() .-]{8,25}$/

type ErrorKey =
  | 'stage'
  | 'need'
  | 'data'
  | 'dataOther'
  | 'platform'
  | 'focus'
  | 'other'
  | 'business'
  | 'neededBy'
  | 'name'
  | 'email'
  | 'phone'
export type Errors = Partial<Record<ErrorKey, string>>

/** Lo que falta en un paso, en el orden en que aparece en la pantalla. */
export function validate(step: QuoteStep, selection: Selection, a: Answers, t: QuoteContent): Errors {
  const errors: Errors = {}
  if (step === 'start' && !a.stage) errors.stage = t.errors.pickOne
  if (step === 'review' && !a.need.trim()) errors.need = t.errors.other
  // Se pregunta en los dos caminos: quien contestó que sí tiene que decir dónde está su información.
  const asksData = step === 'review' || step === 'look'
  if (asksData && a.data.needed && a.data.sources.length === 0) errors.data = t.errors.data
  if (asksData && a.data.sources.includes('other') && !a.data.other.trim()) errors.dataOther = t.errors.dataOther
  if (step === 'project') {
    // Sin plataforma la columna de enfoque está bloqueada: se pide primero lo primero.
    if (selection.platforms.length === 0) errors.platform = t.errors.platform
    else if (selection.focuses.length === 0) errors.focus = t.errors.focus
    if (selection.focuses.includes('other') && !selection.other.trim()) errors.other = t.errors.other
  }
  if (step === 'business') {
    if (!a.business.trim()) errors.business = t.errors.required
    if (a.neededBy && a.neededBy < minDate()) errors.neededBy = t.errors.date
  }
  if (step === 'details') {
    if (!a.name.trim()) errors.name = t.errors.required
    if (!a.email.trim()) errors.email = t.errors.required
    else if (!emailPattern.test(a.email.trim())) errors.email = t.errors.email
    // El teléfono es opcional: solo se revisa si escribió algo.
    if (a.phone.trim() && !phonePattern.test(a.phone.trim())) errors.phone = t.errors.phone
  }
  return errors
}

/** Lo que se guarda. Debe coincidir con firestore.rules. */
export function buildMessage(
  selection: Selection,
  quote: Quote,
  unsure: boolean,
  answers: Answers,
  language: ContactMessage['language'],
): ContactMessage {
  const stage = answers.stage ?? 'idea'
  const isReview = stage === 'existing'
  const isRange = !unsure && quote.status === 'range'
  return {
    stage,
    reviewNeed: isReview ? answers.need.trim() : '',
    reviewLink: isReview ? answers.link.trim() : '',
    unsure,
    users: [...selection.users],
    platforms: [...selection.platforms],
    domain: selection.platforms.includes('web') ? selection.domain : 'none',
    focuses: [...selection.focuses],
    extras: [...selection.extras],
    other: selection.focuses.includes('other') ? selection.other.trim() : '',
    wishes: selection.wishes.map(({ text, focus }) => ({ text, focus })),
    moveData: answers.data.needed === null ? 'none' : answers.data.needed ? 'yes' : 'no',
    dataSources: [...answers.data.sources],
    dataOther: answers.data.sources.includes('other') ? answers.data.other.trim() : '',
    estimate: unsure || isReview ? 'none' : isRange ? 'range' : 'quote',
    total: quote.total,
    // El rango y el tiempo reales, sin los topes que se ven en pantalla.
    min: isRange ? quote.realMin : 0,
    max: isRange ? quote.realMax : 0,
    monthly: quote.monthly,
    weeksMin: isRange ? (quote.realWeeks?.min ?? 0) : 0,
    weeksMax: isRange ? (quote.realWeeks?.max ?? 0) : 0,
    style: stage === 'idea' ? (answers.style ?? 'none') : 'none',
    designNotes: isReview ? '' : answers.notes.trim(),
    business: answers.business.trim(),
    neededBy: answers.neededBy,
    name: answers.name.trim(),
    email: answers.email.trim(),
    phone: answers.phone.trim(),
    message: answers.message.trim(),
    language,
  }
}
