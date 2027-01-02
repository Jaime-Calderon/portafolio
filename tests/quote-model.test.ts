import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  addWish,
  answerData,
  dataToQuote,
  emptyAnswers,
  emptySelection,
  extrasOf,
  fitOf,
  focusOrder,
  getQuote,
  minDate,
  platformOrder,
  stepsFor,
  toPrepare,
  toggleDataSource,
  toggleExtra,
  toggleFocus,
  togglePlatform,
  toggleUser,
  type Answers,
  type Selection,
} from '../src/pages/quote/quote-model.ts'
import { buildMessage, validate } from '../src/pages/quote/quote-message.ts'
import { buildMailto, dataLabel, listItems, toQuoteLabels } from '../src/pages/quote/quote-text.ts'
import { dictionaries, pricedFocusOrder, pricing } from '../src/content/index.ts'

/** Pruebas del cálculo y las reglas de "Cotizar". Se corren con `npm test`. */

const pick = (changes: Partial<Selection>): Selection => ({ ...emptySelection, ...changes })

// ─── Casos con cifras exactas ───

test('empleados, web básica, interno con juntas e inventario', () => {
  const quote = getQuote(
    pick({
      users: ['employees'],
      platforms: ['web'],
      focuses: ['internal'],
      extras: ['meetings', 'inventory'],
    }),
  )
  assert.deepEqual(quote, { status: 'range', missing: [], total: 8500, min: 8500, max: 11000, isFrom: false, realMin: 8500, realMax: 11000, monthly: 0, weeks: { min: 4, max: 5 }, realWeeks: { min: 4, max: 5 } })
})

test('clientes, web con dominio propio y programa de clientes', () => {
  const quote = getQuote(
    pick({ users: ['clients'], platforms: ['web'], domain: 'own', focuses: ['loyalty'] }),
  )
  assert.deepEqual(quote, { status: 'range', missing: [], total: 6500, min: 6500, max: 8500, isFrom: false, realMin: 6500, realMax: 8500, monthly: 1000, weeks: { min: 3, max: 4 }, realWeeks: { min: 3, max: 4 } })
})

test('clientes, las dos apps, programa de clientes, tienda y cobro', () => {
  const quote = getQuote(
    pick({
      users: ['clients'],
      platforms: ['ios', 'android'],
      focuses: ['loyalty', 'store', 'payments'],
    }),
  )
  assert.deepEqual(quote, { status: 'range', missing: [], total: 17000, min: 12500, max: 12500, isFrom: true, realMin: 17000, realMax: 22000, monthly: 1000, weeks: { min: 7, max: 9 }, realWeeks: { min: 7, max: 9 } })
})

// ─── Topes de lo que ve el cliente ───

/** Todo lo que se puede elegir. */
const everything = pick({
  users: ['employees', 'clients'],
  platforms: platformOrder,
  domain: 'own',
  focuses: focusOrder,
  extras: pricedFocusOrder.flatMap((focus) => pricing.focuses[focus].extras.map((extra) => extra.id)),
  other: 'rentas',
  wishes: [{ text: 'un reporte por WhatsApp', focus: 'none' }],
})

test('con todo elegido se ve el tope y queda el cálculo real', () => {
  const quote = getQuote(everything, ['sheets'])
  assert.deepEqual([quote.min, quote.max, quote.isFrom], [12500, 12500, true])
  assert.deepEqual([quote.total, quote.realMin, quote.realMax], [54500, 54500, 71000])
  // El tiempo también se detiene, en 3 meses.
  assert.deepEqual([quote.weeks, quote.realWeeks], [{ min: 9, max: 12 }, { min: 22, max: 29 }])
})

test('desde que el máximo llega a $12,500 se ve "Desde", y el mínimo sigue hasta el tope', () => {
  const base = pick({ users: ['employees'], platforms: ['web'], focuses: ['internal'] })
  const rangeWith = (extras: Selection['extras']) => {
    const { min, max, isFrom, realMin, realMax } = getQuote({ ...base, extras }, ['sheets'])
    return [min, max, isFrom, realMin, realMax]
  }
  assert.deepEqual(rangeWith(['inventory']), [8500, 11000, false, 8500, 11000])
  assert.deepEqual(rangeWith(['meetings', 'inventory']), [9500, 12500, true, 9500, 12500])
  assert.deepEqual(rangeWith(['inventory', 'gantt']), [11500, 12500, true, 11500, 15000])
  assert.deepEqual(rangeWith(['inventory', 'gantt', 'whiteboard']), [12500, 12500, true, 14500, 19000])
})

test('ninguna combinación pasa de los topes ni se queda sin rango', () => {
  const subsets = <T,>(list: readonly T[]) =>
    Array.from({ length: 2 ** list.length }, (_, mask) => list.filter((_, index) => mask & (1 << index)))
  let count = 0
  for (const users of subsets(['employees', 'clients'] as const)) {
    for (const platforms of subsets(platformOrder)) {
      for (const focuses of subsets(focusOrder)) {
        for (const extras of [[], focuses.flatMap((focus) => extrasOf(focus, everything.extras))]) {
          const quote = getQuote(pick({ users, platforms, domain: 'own', focuses, extras }), ['sheets'])
          if (quote.status !== 'range') continue
          count++
          assert.ok(quote.min > 0 && (quote.isFrom || quote.min < quote.max))
          assert.ok(quote.min <= 12500 && quote.max <= 12500)
          assert.equal(quote.isFrom, quote.realMax >= 12500)
          assert.ok(quote.min <= quote.realMin && quote.max <= quote.realMax)
          assert.ok(quote.weeks && quote.weeks.min > 0 && quote.weeks.min < quote.weeks.max && quote.weeks.max <= 12)
        }
      }
    }
  }
  assert.ok(count > 10000)
})

test('a Firestore llega todo lo elegido y lo real; el correo de respaldo lleva lo que se vio', () => {
  const answers: Answers = { ...emptyAnswers, stage: 'idea', data: { needed: true, sources: ['sheets'], other: '' } }
  const quote = getQuote(everything, answers.data.sources)
  const message = buildMessage(everything, quote, false, answers, 'es')
  assert.deepEqual([message.total, message.min, message.max], [54500, 54500, 71000])
  assert.deepEqual([message.weeksMin, message.weeksMax], [22, 29])
  for (const key of ['users', 'platforms', 'domain', 'focuses', 'extras', 'other', 'wishes'] as const) {
    assert.deepEqual(message[key], everything[key], key)
  }

  const money = (value: number) => `$${value}`
  const mail = decodeURIComponent(buildMailto(message, quote, everything, answers, dictionaries.es, money))
  assert.ok(mail.includes('Desde $12500 MXN') && !mail.includes('15500'))
  assert.ok(!mail.includes('54500') && !mail.includes('71000'))
  assert.ok(mail.includes('De 9 a 12 semanas') && !mail.includes('29 semanas'))
})

// ─── Pasar la información que ya tiene ───

const workshop = pick({
  users: ['employees'],
  platforms: ['web'],
  focuses: ['internal'],
  extras: ['meetings', 'inventory'],
})

test('empleados, web básica, interno con juntas e inventario, y Excel', () => {
  const quote = getQuote(workshop, ['sheets'])
  assert.deepEqual(quote, { status: 'range', missing: [], total: 9500, min: 9500, max: 12500, isFrom: true, realMin: 9500, realMax: 12500, monthly: 0, weeks: { min: 4, max: 5 }, realWeeks: { min: 4, max: 5 } })
  assert.deepEqual(dataToQuote(['sheets'], true), [])
})

test('lo mismo con libreta: no suma y queda por cotizar', () => {
  const quote = getQuote(workshop, ['paper'])
  assert.deepEqual([quote.total, quote.min, quote.max], [8500, 8500, 11000])
  assert.deepEqual(dataToQuote(['paper'], true), ['paper'])
})

test('clientes, las dos apps, programa, tienda y cobro, con Excel y otro sistema', () => {
  const quote = getQuote(
    pick({ users: ['clients'], platforms: ['ios', 'android'], focuses: ['loyalty', 'store', 'payments'] }),
    ['sheets', 'system'],
  )
  assert.deepEqual(quote, { status: 'range', missing: [], total: 18000, min: 12500, max: 12500, isFrom: true, realMin: 18000, realMax: 23500, monthly: 1000, weeks: { min: 8, max: 10 }, realWeeks: { min: 8, max: 10 } })
  assert.deepEqual(dataToQuote(['sheets', 'system'], true), ['system'])
})

test('sin rango no se suma nada y todo queda por cotizar', () => {
  const onlyOther = pick({ platforms: ['web'], focuses: ['other'] })
  assert.equal(getQuote(onlyOther, ['sheets']).total, getQuote(onlyOther).total)
  // Quien ya tiene plataforma no lleva selección.
  assert.equal(getQuote(emptySelection, ['sheets']).total, 0)
  assert.deepEqual(dataToQuote(['sheets', 'paper'], false), ['sheets', 'paper'])
})

test('el factor también mueve el precio de Excel', () => {
  const { factor } = pricing
  try {
    pricing.factor = 2
    assert.equal(getQuote(workshop, ['sheets']).total, 19000)
  } finally {
    pricing.factor = factor
  }
})

test('contestar "No" borra lo elegido y resta su precio', () => {
  const yes = toggleDataSource(toggleDataSource(answerData(emptyAnswers.data, true), 'paper'), 'sheets')
  assert.deepEqual(yes, { needed: true, sources: ['sheets', 'paper'], other: '' })
  const no = answerData(yes, false)
  assert.deepEqual(no, { needed: false, sources: [], other: '' })
  assert.equal(getQuote(workshop, no.sources).total, 8500)
})

test('la respuesta se lee en la barra y en el resumen', () => {
  const t = dictionaries.es.quote
  const data = { needed: true, sources: ['sheets', 'system'], other: '' } as const
  const chips = (isRange: boolean) =>
    listItems(emptySelection, data, isRange, t).map((item) => [item.id, item.toQuote])
  assert.deepEqual(chips(true), [['data-sheets', false], ['data-system', true]])
  assert.deepEqual(chips(false), [['data-sheets', true], ['data-system', true]])
  assert.deepEqual(toQuoteLabels(emptySelection, data, true, t), ['Pasar datos de otro sistema'])
  assert.equal(dataLabel(data, t), 'Excel o Google Sheets, Otro sistema o app')
  assert.equal(dataLabel({ needed: false, sources: [], other: '' }, t), 'No')
  assert.equal(dataLabel(emptyAnswers.data, t), '')
})

test('"Otro" pide su texto, no suma y queda por cotizar', () => {
  const t = dictionaries.es.quote
  const empty: Answers = { ...emptyAnswers, stage: 'idea', data: { needed: true, sources: ['sheets', 'other'], other: '  ' } }
  assert.deepEqual(validate('look', workshop, empty, t), { dataOther: t.errors.dataOther })
  assert.deepEqual(validate('look', workshop, { ...empty, data: { ...empty.data, sources: [] } }, t), { data: t.errors.data })

  const answers = { ...empty, data: { ...empty.data, other: ' mensajes de WhatsApp ' } }
  const quote = getQuote(workshop, answers.data.sources)
  assert.deepEqual(validate('look', workshop, answers, t), {})
  assert.equal(quote.total, 9500)
  assert.deepEqual(toQuoteLabels(workshop, answers.data, true, t), ['Pasar otros datos (mensajes de WhatsApp)'])
  assert.equal(dataLabel(answers.data, t), 'Excel o Google Sheets, Otro (mensajes de WhatsApp)')
  assert.equal(buildMessage(workshop, quote, false, answers, 'es').dataOther, 'mensajes de WhatsApp')

  // Si se quita la opción, lo escrito ya no se manda.
  const without = { ...answers, data: toggleDataSource(answers.data, 'other') }
  assert.deepEqual(without.data.sources, ['sheets'])
  assert.equal(buildMessage(workshop, quote, false, without, 'es').dataOther, '')
})

test('"Otro" en el enfoque y "Otro" en los datos no se confunden en la barra', () => {
  const data = { needed: true, sources: ['other'], other: 'fotos' } as const
  const items = listItems(pick({ focuses: ['other'], other: 'rentas' }), data, false, dictionaries.es.quote)
  assert.deepEqual(items.map((item) => item.label), ['rentas', 'Pasar otros datos (fotos)'])
  assert.equal(new Set(items.map((item) => item.id)).size, 2)
})

// ─── Contacto ───

test('el teléfono es opcional y solo se revisa si escribió algo', () => {
  const t = dictionaries.es.quote
  const contact = (phone: string): Answers => ({ ...emptyAnswers, stage: 'idea', name: 'Ana', email: 'ana@example.com', phone })
  for (const phone of ['', '  ', '55 1234 5678', '+52 (55) 1234-5678', ' 5512345678 ']) {
    assert.deepEqual(validate('details', workshop, contact(phone), t), {}, phone)
  }
  for (const phone of ['1234567', 'por correo', '55 1234 567a', '+ ( ) - . -']) {
    assert.deepEqual(validate('details', workshop, contact(phone), t), { phone: t.errors.phone }, phone)
  }
  const quote = getQuote(workshop, [])
  assert.equal(buildMessage(workshop, quote, false, contact(' 55 1234 5678 '), 'es').phone, '55 1234 5678')
  assert.equal(buildMessage(workshop, quote, false, contact(''), 'es').phone, '')
})

// ─── Caminos ───

test('quien ya tiene plataforma no pasa por las funciones ni por el diseño', () => {
  assert.deepEqual(stepsFor('existing'), ['start', 'review', 'business', 'details', 'summary'])
  assert.deepEqual(stepsFor('idea'), ['start', 'project', 'look', 'business', 'details', 'summary'])
  assert.deepEqual(stepsFor('design'), stepsFor('idea'))
})

// ─── Cuándo hay rango y mensualidad ───

test('el acceso de empleados y clientes no se acumula', () => {
  const base = { platforms: ['web'], focuses: ['agenda'] } as const
  const clients = getQuote(pick({ ...base, users: ['clients'] }))
  const both = getQuote(pick({ ...base, users: ['employees', 'clients'] }))
  assert.equal(both.total, clients.total)
})

test('sin plataforma o sin enfoque no hay rango', () => {
  assert.deepEqual(getQuote(emptySelection).missing, ['platform', 'focus'])
  const quote = getQuote(pick({ platforms: ['web'] }))
  assert.equal(quote.status, 'incomplete')
  assert.deepEqual([quote.min, quote.max], [0, 0])
})

test('"Otro" solo queda por cotizar y acompañado no suma', () => {
  const alone = getQuote(pick({ platforms: ['web'], focuses: ['other'] }))
  assert.deepEqual([alone.status, alone.min, alone.max], ['quote', 0, 0])
  const together = getQuote(pick({ platforms: ['web'], focuses: ['agenda', 'other'] }))
  assert.deepEqual([together.status, together.total], ['range', 3500])
})

test('una app lleva mensualidad aunque solo la use el dueño', () => {
  assert.equal(getQuote(pick({ platforms: ['ios'], focuses: ['agenda'] })).monthly, 1000)
})

// ─── Lo que un cambio quita de rebote ───

test('quitar clientes quita tienda y cobro con sus extras, y conserva lo demás', () => {
  const { selection, removed } = toggleUser(
    pick({
      users: ['clients'],
      platforms: ['web'],
      focuses: ['agenda', 'store', 'payments'],
      extras: ['reminders', 'recurring'],
    }),
    'clients',
  )
  assert.deepEqual(selection.focuses, ['agenda'])
  assert.deepEqual(selection.extras, ['reminders'])
  assert.deepEqual(removed, { focuses: ['store', 'payments'], extras: ['recurring'], domain: false })
})

test('tienda y cobro no se pueden elegir sin clientes', () => {
  const before = pick({ platforms: ['web'] })
  assert.equal(toggleFocus(before, 'store').selection, before)
})

test('quitar un enfoque quita solo sus extras', () => {
  const { selection, removed } = toggleFocus(
    pick({ platforms: ['web'], focuses: ['internal', 'pos'], extras: ['gantt', 'tables'] }),
    'internal',
  )
  assert.deepEqual([selection.focuses, selection.extras], [['pos'], ['tables']])
  assert.deepEqual(removed?.extras, ['gantt'])
})

test('quitar la página web quita el dominio propio y conserva los enfoques', () => {
  const { selection, removed } = togglePlatform(
    pick({ platforms: ['web'], domain: 'own', focuses: ['agenda'] }),
    'web',
  )
  assert.deepEqual([selection.domain, selection.focuses, removed?.domain], ['basic', ['agenda'], true])
})

test('un cambio que no quita nada no avisa', () => {
  assert.equal(toggleUser(emptySelection, 'employees').removed, null)
  assert.equal(toggleFocus(pick({ focuses: ['store'] }), 'store').removed, null)
})

test('los extras quedan en el orden de la página', () => {
  const selection = toggleExtra(toggleExtra(emptySelection, 'tables'), 'meetings')
  assert.deepEqual(selection.extras, ['meetings', 'tables'])
})

test('las funciones pedidas ignoran vacíos y se detienen en cinco', () => {
  let selection = addWish(emptySelection, { text: '   ', focus: 'none' })
  assert.equal(selection.wishes.length, 0)
  for (let i = 0; i < 7; i++) selection = addWish(selection, { text: ` f${i} `, focus: 'none' })
  assert.equal(selection.wishes.length, 5)
  assert.equal(selection.wishes[0]?.text, 'f0')
})

// ─── Pantalla de gracias ───

test('pide solo lo que aplica para la videollamada', () => {
  assert.deepEqual(toPrepare({ ...emptyAnswers, stage: 'existing' }, true), ['platform', 'problems'])
  assert.deepEqual(toPrepare({ ...emptyAnswers, stage: 'design' }, false), ['design', 'today'])
  assert.deepEqual(toPrepare({ ...emptyAnswers, stage: 'idea' }, true), ['today', 'toQuote'])
})

// ─── Tiempo ───

test('el tiempo siempre es un rango y solo sale si hay precio', () => {
  assert.deepEqual(getQuote(pick({ platforms: ['web'], focuses: ['internal'] })).weeks, { min: 2, max: 3 })
  assert.equal(getQuote(pick({ platforms: ['web'], focuses: ['other'] })).weeks, null)
  assert.equal(getQuote(emptySelection).weeks, null)
})

test('la fecha se compara con lo más que tarda normalmente', () => {
  const today = new Date(2026, 11, 28, 23, 30)
  const weeks = { min: 3, max: 4 }
  assert.equal(minDate(today), '2026-12-29')
  assert.equal(fitOf('', weeks, today), 'none')
  assert.equal(fitOf('2027-01-24', weeks, today), 'rush')
  assert.equal(fitOf('2027-01-25', weeks, today), 'usual')
  assert.equal(fitOf('2027-01-10', null, today), 'unknown')
})

test('cada servicio de "Qué incluye" tiene su descripción en los dos idiomas', () => {
  for (const { quote, included } of Object.values(dictionaries)) {
    for (const focus of pricedFocusOrder) {
      const names = quote.project.functions.included[focus]
      assert.equal(included.catalog.areas[focus].included.length, names.length, focus)
    }
  }
})
