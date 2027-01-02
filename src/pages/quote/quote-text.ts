import { pricing, site, type Content, type DataSource, type QuoteContent } from '../../content/index.ts'
import type { ContactMessage } from '../../lib/firebase.ts'
import { dataToQuote, extrasOf, type Answers, type DataTransfer, type Quote, type Selection } from './quote-model.ts'

/** Convierte la selección en textos: la lista de la barra, el resumen y el correo de respaldo. */

// ─── Lista y resumen ───

export interface ListItem {
  id: string
  label: string
  /** Se cotiza aparte del rango. */
  toQuote?: boolean
}

/** El precio que se ve: el rango, o "Desde $9,500" si el máximo llega al tope. */
export function priceLabel({ min, max, isFrom }: Quote, { total }: QuoteContent, money: (value: number) => string): string {
  return isFrom ? `${total.from} ${money(min)} MXN` : `${money(min)} ${total.to} ${money(max)} MXN`
}

/** En "Otro" se agrega lo que escribió la persona: "Otro (mensajes de WhatsApp)". */
function withOther(names: Record<DataSource, string>, source: DataSource, other: string): string {
  const text = source === 'other' ? other.trim() : ''
  return text ? `${names[source]} (${text})` : names[source]
}

/** Todo lo elegido, en una sola lista corta. El dueño no sale porque siempre está. */
export function listItems(
  selection: Selection,
  { sources, other }: DataTransfer,
  isRange: boolean,
  t: QuoteContent,
): ListItem[] {
  const { users, platforms, domain, focuses, functions } = t.project
  const items: ListItem[] = selection.users.map((user) => ({ id: user, label: users.options[user].label }))
  for (const platform of selection.platforms) {
    items.push({ id: platform, label: platforms.options[platform] })
    if (platform === 'web' && selection.domain === 'own') items.push({ id: 'own', label: domain.options.own.label })
  }
  for (const focus of selection.focuses) {
    if (focus === 'other') {
      items.push({ id: focus, label: selection.other.trim() || focuses.options.other, toQuote: true })
      continue
    }
    items.push({ id: focus, label: focuses.options[focus] })
    for (const extra of extrasOf(focus, selection.extras)) items.push({ id: extra, label: functions.extras[extra] })
  }
  selection.wishes.forEach((wish, index) =>
    items.push({ id: `wish-${index}-${wish.text}`, label: wish.text, toQuote: true }),
  )
  const pending = dataToQuote(sources, isRange)
  for (const source of sources) {
    const label = withOther(t.data.items, source, other)
    items.push({ id: `data-${source}`, label, toQuote: pending.includes(source) })
  }
  return items
}

export function userLabels(selection: Selection, t: QuoteContent): string[] {
  const { owner, options } = t.project.users
  return [owner.label, ...selection.users.map((user) => options[user].label)]
}

/** Las plataformas; la página web lleva entre paréntesis su tipo de dirección. */
export function platformLabels(selection: Selection, t: QuoteContent): string[] {
  const { platforms, domain } = t.project
  return selection.platforms.map((platform) =>
    platform === 'web'
      ? `${platforms.options.web} (${domain.options[selection.domain].label.toLowerCase()})`
      : platforms.options[platform],
  )
}

export interface FocusBlock {
  id: string
  title: string
  functions: string[]
  toQuote: boolean
}

/** Cada enfoque con lo que incluye y sus extras. En "Otro" va lo que escribió la persona. */
export function focusBlocks(selection: Selection, t: QuoteContent): FocusBlock[] {
  const { focuses, functions } = t.project
  return selection.focuses.map((focus) => {
    const title = focuses.options[focus]
    if (focus === 'other') {
      const text = selection.other.trim()
      return { id: focus, title, functions: text ? [text] : [], toQuote: true }
    }
    const extras = extrasOf(focus, selection.extras).map((extra) => functions.extras[extra])
    return { id: focus, title, functions: [...functions.included[focus], ...extras], toQuote: false }
  })
}

export function wishLabels(selection: Selection, t: QuoteContent): string[] {
  return selection.wishes.map((wish) =>
    wish.focus === 'none' ? wish.text : `${wish.text} (${t.project.focuses.options[wish.focus]})`,
  )
}

/** Lo que contestó sobre su información actual: dónde la tiene, "No", o vacío si no contestó. */
export function dataLabel({ needed, sources, other }: DataTransfer, t: QuoteContent): string {
  if (needed === null) return ''
  return needed ? sources.map((source) => withOther(t.data.options, source, other)).join(', ') : t.data.no
}

/** Lo que no tiene precio: el enfoque "Otro", las funciones pedidas con palabras y los datos sin precio fijo. */
export function toQuoteLabels(
  selection: Selection,
  { sources, other }: DataTransfer,
  isRange: boolean,
  t: QuoteContent,
): string[] {
  const focus = selection.focuses.includes('other') ? selection.other.trim() : ''
  const data = dataToQuote(sources, isRange).map((source) => withOther(t.data.items, source, other))
  return [...(focus ? [focus] : []), ...wishLabels(selection, t), ...data]
}

/** "15 de enero de 2027". */
export function dateLabel(date: string, content: Content): string {
  // Al mediodía, para que la zona horaria no la recorra un día.
  return new Intl.DateTimeFormat(content.demos.locale, { dateStyle: 'long' }).format(new Date(`${date}T12:00`))
}

/** El proyecto en una línea, para la pantalla de gracias. */
export function shortProject({ stage }: Answers, selection: Selection, t: QuoteContent): string {
  const focuses = selection.focuses.filter((focus) => focus !== 'other')
  const parts = [...platformLabels(selection, t), ...focuses.map((focus) => t.project.focuses.options[focus])]
  return parts.join(', ') || t.start.options[stage ?? 'idea'].label
}

/** Lo que contestó de diseño, en una lista; vacía si se saltó el paso. */
export function lookLabels({ stage, style, notes }: Answers, t: QuoteContent): string[] {
  const { look } = t
  return [
    // La estética solo se pregunta si todavía no tiene un diseño.
    stage !== 'design' && style ? look.style.options[style].label : '',
    notes.trim(),
  ].filter(Boolean)
}

// ─── Correo de respaldo ───

/**
 * Correo con todo el proyecto, para cuando el sitio no está conectado a Firebase. Lo ve la persona,
 * así que lleva el rango y el tiempo con topes, no los reales de `data`.
 */
export function buildMailto(
  data: ContactMessage,
  quote: Quote,
  selection: Selection,
  answers: Answers,
  content: Content,
  money: (value: number) => string,
): string {
  const t = content.quote
  const { labels } = t.mail
  const estimate = {
    range: priceLabel(quote, t, money),
    quote: t.total.toQuote,
    none: t.mail.unsure,
  }[data.estimate]

  const lines = [`${labels.stage}: ${t.start.options[data.stage].label}`]
  if (data.stage === 'existing') {
    lines.push(`${labels.need}: ${data.reviewNeed}`)
    if (data.reviewLink) lines.push(`${labels.link}: ${data.reviewLink}`)
  } else {
    lines.push(`${labels.users}: ${userLabels(selection, t).join(', ')}`)
  }
  if (data.platforms.length > 0) lines.push(`${labels.platforms}: ${platformLabels(selection, t).join(', ')}`)
  if (data.focuses.length > 0) {
    lines.push(`${labels.focuses}:`)
    for (const block of focusBlocks(selection, t)) {
      const functions = block.functions.length > 0 ? `: ${block.functions.join(', ')}` : ''
      lines.push(`- ${block.title}${functions}${block.toQuote ? ` (${t.total.toQuote})` : ''}`)
    }
  }
  if (data.wishes.length > 0) {
    lines.push(`${labels.wishes} (${t.total.toQuote}):`, ...wishLabels(selection, t).map((wish) => `- ${wish}`))
  }
  if (data.moveData === 'no') lines.push(`${labels.data}: ${t.data.no}`)
  if (data.dataSources.length > 0) {
    const pending = dataToQuote(data.dataSources, data.estimate === 'range')
    lines.push(
      `${labels.data}:`,
      ...data.dataSources.map((source) => {
        const label = withOther(t.data.options, source, data.dataOther)
        return `- ${label}${pending.includes(source) ? ` (${t.total.toQuote})` : ''}`
      }),
    )
  }
  if (data.stage !== 'existing') lines.push(`${labels.estimate}: ${estimate}`)
  if (data.weeksMax > 0 && quote.weeks) {
    lines.push(`${labels.time}: ${t.time.short(quote.weeks.min, quote.weeks.max)}`)
  }
  if (data.monthly > 0) lines.push(`${labels.monthly}: ${t.monthly.price(money(pricing.monthly))}`)
  const look = data.stage === 'existing' ? [] : lookLabels(answers, t)
  if (look.length > 0) lines.push('', `${labels.look}:`, ...look.map((line) => `- ${line}`))
  lines.push(
    '',
    `${labels.business}: ${data.business}`,
    ...(data.neededBy ? [`${labels.date}: ${dateLabel(data.neededBy, content)}`] : []),
    `${labels.name}: ${data.name}`,
    `${labels.email}: ${data.email}`,
    ...(data.phone ? [`${labels.phone}: ${data.phone}`] : []),
  )
  if (data.message) lines.push('', `${labels.message}:`, data.message)
  // Los saltos de línea van como CRLF: así los piden los enlaces mailto.
  const query = `subject=${encodeURIComponent(t.mail.subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`
  return `mailto:${site.email}?${query}`
}
