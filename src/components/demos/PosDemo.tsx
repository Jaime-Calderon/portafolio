import {
  ArrowRight,
  Banknote,
  Check,
  ChefHat,
  CreditCard,
  Minus,
  Plus,
  ReceiptText,
  Send,
  TrendingUp,
} from 'lucide-react'
import { useState } from 'react'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { demoButton, useFormatters } from './demo-shared.ts'
import type { DemoScreenProps } from './demo-shared.ts'

const TABLES = [1, 2, 3, 4, 5, 6]
const TIP_OPTIONS = [0, 10, 15]
const MINE = 'mine'

type Method = 'cash' | 'card'

interface Recorded {
  amount: number
  checks: number
  units: Record<string, number>
}

interface TicketProps {
  title: string
  time: string
  lines: readonly string[]
  ready: boolean
  highlight?: boolean
  readyLabel: string
  markReadyLabel: string
  onReady: () => void
}

function Ticket({ title, time, lines, ready, highlight, readyLabel, markReadyLabel, onReady }: TicketProps) {
  return (
    <li
      className={cn(
        'flex flex-col rounded-xl border bg-surface p-4 transition',
        ready
          ? 'border-emerald-500/40 opacity-75'
          : highlight
            ? 'border-accent shadow-md shadow-violet-600/10'
            : 'border-line',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-ink">{title}</span>
        <span className="text-xs text-muted">{time}</span>
      </div>
      <ul className="mt-2 flex-1 space-y-1 text-sm text-ink-soft">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {ready ? (
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
          <Check aria-hidden="true" className="size-4" />
          {readyLabel}
        </p>
      ) : (
        <button type="button" onClick={onReady} className={cn(demoButton.secondary, 'mt-3 py-2')}>
          {markReadyLabel}
        </button>
      )}
    </li>
  )
}

/** Demo del punto de venta: el pedido viaja de la mesa a la cocina, al cobro y al reporte. */
export function PosDemo({ step, goTo }: DemoScreenProps) {
  const t = useContent().demos.apps.pos
  const { money, number } = useFormatters()
  const [table, setTable] = useState(4)
  const [category, setCategory] = useState(0)
  const [order, setOrder] = useState<Record<string, number>>({ tacos: 3, horchata: 2 })
  const [sent, setSent] = useState(false)
  const [ready, setReady] = useState<string[]>([])
  const [method, setMethod] = useState<Method>('card')
  const [tip, setTip] = useState(10)
  const [paid, setPaid] = useState(false)
  const [recorded, setRecorded] = useState<Recorded>({ amount: 0, checks: 0, units: {} })

  const busyTables = t.otherTickets.map((ticket) => ticket.table)
  const menu = t.categories.flatMap((group) => group.items)
  const nameOf = (id: string) => menu.find((item) => item.id === id)?.name ?? id
  const lines = menu
    .filter((item) => (order[item.id] ?? 0) > 0)
    .map((item) => ({ ...item, quantity: order[item.id] ?? 0 }))
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0)
  const tipAmount = Math.round((subtotal * tip) / 100)
  const total = subtotal + tipAmount
  const methodLabel = method === 'cash' ? t.cash : t.card

  const change = (id: string, delta: number) =>
    setOrder((current) => ({ ...current, [id]: Math.max(0, (current[id] ?? 0) + delta) }))

  const markReady = (key: string) => setReady((list) => [...list, key])

  const pay = () => {
    setPaid(true)
    setRecorded((previous) => {
      const units = { ...previous.units }
      for (const line of lines) units[line.id] = (units[line.id] ?? 0) + line.quantity
      return { amount: previous.amount + total, checks: previous.checks + 1, units }
    })
  }

  const newCheck = () => {
    setOrder({})
    setSent(false)
    setPaid(false)
    setTip(10)
    setReady((list) => list.filter((key) => key !== MINE))
    goTo(0)
  }

  if (step === 1) {
    return (
      <div>
        <h3 className="flex items-center gap-2 font-semibold text-ink">
          <ChefHat aria-hidden="true" className="size-5 text-accent" />
          {t.kitchenTitle}
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {sent ? (
            <Ticket
              title={t.tableName(table)}
              time={t.justNow}
              lines={lines.map((line) => t.lineItem(line.quantity, line.name))}
              ready={ready.includes(MINE)}
              highlight
              readyLabel={t.ready}
              markReadyLabel={t.markReady}
              onReady={() => markReady(MINE)}
            />
          ) : (
            <li className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-line p-4 text-center">
              <p className="text-sm text-muted">{t.notSent}</p>
              <button
                type="button"
                disabled={lines.length === 0}
                onClick={() => setSent(true)}
                className={cn(demoButton.primary, 'mt-3')}
              >
                <Send aria-hidden="true" className="size-4" />
                {t.sendNow}
              </button>
            </li>
          )}
          {t.otherTickets.map((ticket, index) => {
            const key = `ticket-${index}`
            return (
              <Ticket
                key={key}
                title={t.tableName(ticket.table)}
                time={t.minutesAgo(ticket.minutes)}
                lines={ticket.items.map((item) => t.lineItem(item.quantity, nameOf(item.id)))}
                ready={ready.includes(key)}
                readyLabel={t.ready}
                markReadyLabel={t.markReady}
                onReady={() => markReady(key)}
              />
            )
          })}
        </ul>
      </div>
    )
  }

  if (step === 2) {
    if (paid) {
      return (
        <div className="mx-auto max-w-sm py-8 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 motion-safe:animate-fade-up dark:text-emerald-300">
            <Check aria-hidden="true" className="size-8" />
          </span>
          <h3 className="mt-4 text-xl font-bold text-ink">{t.paidTitle}</h3>
          <p className="mt-1 text-muted">{t.paidDetail(money(total), methodLabel)}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => goTo(3)} className={demoButton.primary}>
              <TrendingUp aria-hidden="true" className="size-4" />
              {t.viewReport}
            </button>
            <button type="button" onClick={newCheck} className={demoButton.secondary}>
              {t.newCheck}
            </button>
          </div>
        </div>
      )
    }

    if (lines.length === 0) {
      return (
        <div className="py-12 text-center">
          <p className="text-muted">{t.emptyCheck}</p>
          <button type="button" onClick={() => goTo(0)} className={cn(demoButton.secondary, 'mt-4')}>
            {t.goToOrder}
          </button>
        </div>
      )
    }

    return (
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-surface-muted p-4">
          <h3 className="flex items-center gap-2 font-semibold text-ink">
            <ReceiptText aria-hidden="true" className="size-4 text-accent" />
            {t.checkTitle} · {t.tableName(table)}
          </h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            {lines.map((line) => (
              <li key={line.id} className="flex justify-between gap-3">
                <span className="text-ink-soft">{t.lineItem(line.quantity, line.name)}</span>
                <span className="text-ink tabular-nums">{money(line.price * line.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">{t.subtotal}</dt>
              <dd className="text-ink tabular-nums">{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">
                {t.tip} ({tip}%)
              </dt>
              <dd className="text-ink tabular-nums">{money(tipAmount)}</dd>
            </div>
            <div className="flex justify-between text-base font-bold">
              <dt className="text-ink">{t.total}</dt>
              <dd className="text-ink tabular-nums">{money(total)}</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-5">
          <fieldset>
            <legend className="text-sm font-semibold text-ink">{t.paymentMethod}</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(['cash', 'card'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={method === option}
                  onClick={() => setMethod(option)}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition',
                    method === option
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-line bg-surface text-ink-soft hover:border-accent/50',
                  )}
                >
                  {option === 'cash' ? (
                    <Banknote aria-hidden="true" className="size-4" />
                  ) : (
                    <CreditCard aria-hidden="true" className="size-4" />
                  )}
                  {option === 'cash' ? t.cash : t.card}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold text-ink">{t.tip}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {TIP_OPTIONS.map((percent) => (
                <button
                  key={percent}
                  type="button"
                  aria-pressed={tip === percent}
                  onClick={() => setTip(percent)}
                  className={cn(demoButton.chip, tip === percent ? demoButton.chipOn : demoButton.chipOff)}
                >
                  {t.tipOption(percent)}
                </button>
              ))}
            </div>
          </fieldset>
          <button type="button" onClick={pay} className={cn(demoButton.primary, 'w-full py-3 text-base')}>
            {t.charge(money(total))}
          </button>
        </div>
      </div>
    )
  }

  if (step === 3) {
    const sales = t.baseSales + recorded.amount
    const checks = t.baseChecks + recorded.checks
    const stats = [
      { label: t.salesToday, value: money(sales) },
      { label: t.checks, value: number(checks) },
      { label: t.averageCheck, value: money(Math.round(sales / checks)) },
    ]
    const sellers = t.topSellersData
      .map((seller) => ({
        ...seller,
        name: nameOf(seller.id),
        units: seller.units + (recorded.units[seller.id] ?? 0),
      }))
      .sort((a, b) => b.units - a.units)
    const maxUnits = Math.max(1, ...sellers.map((seller) => seller.units))

    return (
      <div>
        <div className="grid gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={cn(
                'rounded-xl border bg-surface p-4 transition',
                recorded.checks > 0 ? 'border-accent/40' : 'border-line',
              )}
            >
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold text-ink tabular-nums">{stat.value}</p>
            </div>
          ))}
        </div>
        {recorded.checks > 0 ? (
          <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            <Check aria-hidden="true" className="size-4" />
            {t.saleIncluded}
          </p>
        ) : (
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            {t.saleMissing}
            <button
              type="button"
              onClick={() => goTo(2)}
              className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
            >
              {t.goToPayment}
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </button>
          </p>
        )}
        <h3 className="mt-6 font-semibold text-ink">{t.topSellers}</h3>
        <ul className="mt-3 space-y-3">
          {sellers.map((seller) => (
            <li key={seller.id}>
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-ink">{seller.name}</span>
                <span className="text-muted">{t.unitsSold(number(seller.units))}</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-surface-muted">
                <div
                  className="h-full rounded-full bg-brand transition-all duration-700"
                  style={{ width: `${(seller.units / maxUnits) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="text-xs font-bold tracking-wide text-muted uppercase">{t.tablesLabel}</legend>
        <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {TABLES.map((tableNumber) => {
            const busy = busyTables.includes(tableNumber)
            const active = tableNumber === table
            return (
              <button
                key={tableNumber}
                type="button"
                disabled={busy || paid}
                aria-pressed={active}
                onClick={() => setTable(tableNumber)}
                className={cn(
                  'rounded-xl border px-2.5 py-2 text-left transition disabled:cursor-not-allowed',
                  active ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:border-accent/50',
                  busy && 'opacity-60',
                )}
              >
                <span className="block text-sm font-semibold text-ink">{t.tableName(tableNumber)}</span>
                <span
                  className={cn(
                    'flex items-center gap-1.5 text-xs font-medium',
                    busy ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-700 dark:text-emerald-300',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn('size-1.5 rounded-full', busy ? 'bg-amber-500' : 'bg-emerald-500')}
                  />
                  {busy ? t.busy : t.free}
                </span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <fieldset>
            <legend className="sr-only">{t.categoriesLabel}</legend>
            <div className="flex flex-wrap gap-2">
              {t.categories.map((group, index) => (
                <button
                  key={group.name}
                  type="button"
                  aria-pressed={index === category}
                  onClick={() => setCategory(index)}
                  className={cn(demoButton.chip, index === category ? demoButton.chipOn : demoButton.chipOff)}
                >
                  {group.name}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-3">
            {(t.categories[category]?.items ?? []).map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={paid}
                onClick={() => change(item.id, 1)}
                className="group rounded-xl border border-line bg-surface p-3 text-left transition hover:border-accent/50 active:scale-[0.98] disabled:opacity-50"
              >
                <span className="block text-sm font-semibold text-ink">{item.name}</span>
                <span className="mt-1 flex items-center justify-between text-sm text-muted">
                  {money(item.price)}
                  <Plus aria-hidden="true" className="size-4 text-accent opacity-60 transition group-hover:opacity-100" />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col rounded-xl border border-line bg-surface-muted p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-ink">
              {t.checkTitle} · {t.tableName(table)}
            </h3>
            {(paid || sent) && (
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-xs font-semibold',
                  paid
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-accent-soft text-accent-soft-ink',
                )}
              >
                {paid ? t.paidBadge : t.inKitchen}
              </span>
            )}
          </div>
          {lines.length === 0 ? (
            <p className="mt-3 flex-1 text-sm text-muted">{t.emptyCheck}</p>
          ) : (
            <ul className="mt-3 flex-1 space-y-1.5">
              {lines.map((line) => (
                <li key={line.id} className="flex items-center gap-2 text-sm">
                  <span className="min-w-0 flex-1 text-ink">{t.lineItem(line.quantity, line.name)}</span>
                  <span className="text-ink-soft tabular-nums">{money(line.price * line.quantity)}</span>
                  {!paid && (
                    <button
                      type="button"
                      aria-label={t.removeOne(line.name)}
                      onClick={() => change(line.id, -1)}
                      className="grid size-6 place-items-center rounded-md text-muted transition hover:bg-surface hover:text-ink"
                    >
                      <Minus aria-hidden="true" className="size-3.5" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
            <span className="text-sm text-muted">{t.subtotal}</span>
            <span className="text-lg font-bold text-ink tabular-nums">{money(subtotal)}</span>
          </div>
          {paid ? (
            <button type="button" onClick={newCheck} className={cn(demoButton.secondary, 'mt-3 w-full')}>
              {t.newCheck}
            </button>
          ) : (
            <>
              <button
                type="button"
                disabled={lines.length === 0 || sent}
                onClick={() => setSent(true)}
                className={cn(demoButton.primary, 'mt-3 w-full')}
              >
                {sent ? (
                  <Check aria-hidden="true" className="size-4" />
                ) : (
                  <Send aria-hidden="true" className="size-4" />
                )}
                {sent ? t.inKitchen : t.sendToKitchen}
              </button>
              {sent && (
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  className="mt-2 inline-flex items-center justify-center gap-1 text-sm font-semibold text-accent hover:underline"
                >
                  {t.steps[1]?.title}
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
