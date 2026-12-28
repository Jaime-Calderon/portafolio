import { useState } from 'react'
import type { PosPaymentMethod } from '../../../content/index.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import type { DemoScreenProps } from '../demo-shared.ts'
import { MY_TICKET, cashOptions, emptyRecorded } from './pos-model.ts'
import type { CashMovement, LogEvent, Recorded } from './pos-model.ts'
import { PosKitchen } from './PosKitchen.tsx'
import { PosOrder } from './PosOrder.tsx'
import { PosPayment } from './PosPayment.tsx'
import { PosShiftCut } from './PosShiftCut.tsx'
import { PosStats } from './PosStats.tsx'

/**
 * Demo del punto de venta: el pedido viaja de la mesa a la cocina y al cobro, y todo lo que pasa
 * se refleja en el corte de caja del turno y en las estadísticas.
 * Aquí vive el estado que comparten los cinco pasos; cada paso es un archivo aparte.
 */
export function PosDemo({ step, goTo }: DemoScreenProps) {
  const t = useContent().demos.apps.pos

  // ─── Estado: la cuenta que se está atendiendo ───
  const [table, setTable] = useState(4)
  const [category, setCategory] = useState(0)
  const [order, setOrder] = useState<Record<string, number>>({ tacos: 3, horchata: 2 })
  const [guests, setGuests] = useState(2)
  const [sent, setSent] = useState(false)
  const [ready, setReady] = useState<string[]>([])
  const [method, setMethod] = useState<PosPaymentMethod>('card')
  const [tip, setTip] = useState(10)
  /** Billete con el que pagan en efectivo; null = exacto. */
  const [received, setReceived] = useState<number | null>(null)
  const [paid, setPaid] = useState(false)

  // ─── Estado: el turno (alimenta el corte de caja y las estadísticas) ───
  const [recorded, setRecorded] = useState<Recorded>(emptyRecorded)
  const [log, setLog] = useState<LogEvent[]>([])
  const [movements, setMovements] = useState<CashMovement[]>([])
  const [counted, setCounted] = useState('')
  const [closed, setClosed] = useState(false)

  // ─── Cuentas: renglones, propina, total y billetes para el cambio ───
  const busyTables = t.otherTickets.map((ticket) => ticket.table)
  const lines = t.categories
    .flatMap((group) => group.items)
    .filter((item) => (order[item.id] ?? 0) > 0)
    .map((item) => ({ ...item, quantity: order[item.id] ?? 0 }))
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0)
  const tipAmount = Math.round((subtotal * tip) / 100)
  const total = subtotal + tipAmount
  const billOptions = cashOptions(total)
  const bill = received !== null && billOptions.includes(received) ? received : null

  // ─── Acciones ───
  const changeQuantity = (id: string, delta: number) =>
    setOrder((current) => ({ ...current, [id]: Math.max(0, (current[id] ?? 0) + delta) }))

  const send = () => {
    setSent(true)
    setLog((events) => [...events, { kind: 'sent', table }])
  }

  /** Cobra la cuenta y la suma al turno: ventas, propinas, comensales, piezas y forma de pago. */
  const pay = () => {
    setPaid(true)
    setRecorded((previous) => {
      const units = { ...previous.units }
      for (const line of lines) units[line.id] = (units[line.id] ?? 0) + line.quantity
      return {
        sales: previous.sales + subtotal,
        tips: previous.tips + tipAmount,
        checks: previous.checks + 1,
        guests: previous.guests + guests,
        units,
        methods: { ...previous.methods, [method]: previous.methods[method] + subtotal },
      }
    })
    setLog((events) => [...events, { kind: 'paid', table, amount: total, method }])
  }

  /** Deja la mesa lista para otra cuenta; lo cobrado se queda en el turno. */
  const newCheck = () => {
    setOrder({})
    setSent(false)
    setPaid(false)
    setTip(10)
    setGuests(2)
    setReceived(null)
    setReady((list) => list.filter((key) => key !== MY_TICKET))
    goTo(0)
  }

  // ─── Pantalla de cada paso ───
  if (step === 1) {
    return (
      <PosKitchen
        table={table}
        lines={lines}
        sent={sent}
        ready={ready}
        onSend={send}
        onReady={(key) => setReady((list) => [...list, key])}
      />
    )
  }

  if (step === 2) {
    return (
      <PosPayment
        table={table}
        lines={lines}
        subtotal={subtotal}
        tip={tip}
        tipAmount={tipAmount}
        total={total}
        method={method}
        billOptions={billOptions}
        bill={bill}
        paid={paid}
        closed={closed}
        onTip={setTip}
        onMethod={setMethod}
        onReceived={setReceived}
        onPay={pay}
        onReopen={() => setClosed(false)}
        onNewCheck={newCheck}
        goTo={goTo}
      />
    )
  }

  if (step === 3) {
    return (
      <PosShiftCut
        recorded={recorded}
        movements={movements}
        log={log}
        counted={counted}
        closed={closed}
        onCount={setCounted}
        onAddMovement={(movement) => {
          setMovements((list) => [...list, movement])
          setLog((events) => [...events, { kind: 'movement', movement }])
        }}
        onClose={(difference) => {
          setClosed(true)
          setLog((events) => [...events, { kind: 'closed', difference }])
        }}
        onReopen={() => setClosed(false)}
      />
    )
  }

  if (step === 4) return <PosStats recorded={recorded} goTo={goTo} />

  return (
    <PosOrder
      table={table}
      busyTables={busyTables}
      category={category}
      lines={lines}
      subtotal={subtotal}
      guests={guests}
      sent={sent}
      paid={paid}
      onTable={setTable}
      onCategory={setCategory}
      onChange={changeQuantity}
      onGuests={setGuests}
      onSend={send}
      onNewCheck={newCheck}
      goTo={goTo}
    />
  )
}
