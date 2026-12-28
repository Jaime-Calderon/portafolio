import { AlertTriangle, Check, CheckCircle2, RotateCcw, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import { sum } from './production-model.ts'
import { Notice } from './production-ui.tsx'

interface ProductionWarehouseProps {
  lots: readonly (readonly number[])[]
  requested: readonly boolean[]
  onUse: (material: number, quantities: number[]) => void
  onRequest: (material: number) => void
  onReset: () => void
}

/** Almacén por lotes: existencias contra el mínimo y consumo del lote más antiguo primero. */
export function ProductionWarehouse({ lots, requested, onUse, onRequest, onReset }: ProductionWarehouseProps) {
  const t = useContent().demos.apps.production
  const { number } = useFormatters()
  const [notice, setNotice] = useState('')

  // ─── Existencias ───
  const stockOf = (index: number) => sum(lots[index] ?? [])
  const lowCount = t.materials.filter((material, index) => stockOf(index) < material.min).length

  // PEPS: se descuenta del lote más antiguo y, si no alcanza, del siguiente.
  const use = (index: number) => {
    const material = t.materials[index]
    const current = lots[index]
    if (!material || !current) return
    let remaining = material.use
    const used: string[] = []
    const next = current.map((quantity, lotIndex) => {
      if (remaining <= 0 || quantity <= 0) return quantity
      const take = Math.min(quantity, remaining)
      remaining -= take
      used.push(material.lots[lotIndex]?.code ?? '')
      return quantity - take
    })
    onUse(index, next)
    setNotice(t.fifoUsed(`${number(material.use - remaining)} ${material.unit}`, used))
  }

  return (
    <div>
      {/* ─── Aviso de materiales bajo el mínimo ─── */}
      <p
        className={cn(
          'flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold',
          lowCount > 0
            ? 'bg-amber-500/15 text-amber-800 dark:text-amber-200'
            : 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200',
        )}
      >
        {lowCount > 0 ? (
          <AlertTriangle aria-hidden="true" className="size-4 shrink-0" />
        ) : (
          <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
        )}
        {lowCount > 0 ? t.warehouseAlert(lowCount) : t.warehouseOk}
      </p>

      {/* ─── Materiales con sus lotes ─── */}
      <ul className="mt-2 divide-y divide-line">
        {t.materials.map((material, index) => {
          const stock = stockOf(index)
          const low = stock < material.min
          // La barra se llena con tres veces el mínimo; la marca vertical es el mínimo.
          const width = Math.min(100, (stock / (material.min * 3)) * 100)
          const quantities = lots[index] ?? []
          const nextLot = quantities.findIndex((quantity) => quantity > 0)
          return (
            <li
              key={material.name}
              className="grid gap-3 py-4 @2xl:grid-cols-[minmax(0,1fr)_11rem] @2xl:items-center @2xl:gap-6"
            >
              <div className="min-w-0">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-ink">{material.name}</span>
                  <span className="text-sm whitespace-nowrap text-ink-soft">
                    <strong className="text-ink">{number(stock)}</strong> {material.unit}
                  </span>
                </div>
                <div className={cn('relative mt-2 h-2 rounded-full', low ? 'bg-chart-warn/25' : 'bg-chart-1/15')}>
                  <div
                    className={cn('h-full rounded-full transition-all duration-500', low ? 'bg-chart-warn' : 'bg-chart-1')}
                    style={{ width: `${width}%` }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/3 h-4 w-0.5 -translate-y-1/2 rounded bg-ink/40"
                  />
                </div>
                <div className="mt-1.5 flex justify-between gap-3 text-xs">
                  <span className="text-muted">{t.minimum(`${number(material.min)} ${material.unit}`)}</span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 font-semibold',
                      low ? 'text-chart-warn-ink' : 'text-emerald-700 dark:text-emerald-300',
                    )}
                  >
                    {low ? (
                      <AlertTriangle aria-hidden="true" className="size-3.5" />
                    ) : (
                      <CheckCircle2 aria-hidden="true" className="size-3.5" />
                    )}
                    {low ? t.belowMin : t.enough}
                  </span>
                </div>
                <ul aria-label={t.lotsLabel} className="mt-2 flex flex-wrap gap-1.5">
                  {material.lots.map((lot, lotIndex) => {
                    const quantity = quantities[lotIndex] ?? 0
                    return (
                      <li
                        key={lot.code}
                        className={cn(
                          'rounded-md border px-2 py-0.5 text-xs',
                          quantity === 0
                            ? 'border-line text-muted line-through opacity-70'
                            : lotIndex === nextLot
                              ? 'border-accent/50 bg-accent-soft/60 text-ink-soft'
                              : 'border-line bg-surface text-ink-soft',
                        )}
                      >
                        <span className="font-mono font-semibold text-ink">{lot.code}</span> · {lot.received} ·{' '}
                        {number(quantity)} {material.unit}
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2 @2xl:flex-col">
                <button
                  type="button"
                  disabled={stock === 0}
                  onClick={() => use(index)}
                  className={cn(demoButton.secondary, 'py-2')}
                >
                  {t.consume(`${number(material.use)} ${material.unit}`)}
                </button>
                {low &&
                  (requested[index] ? (
                    <span className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                      <Check aria-hidden="true" className="size-4" />
                      {t.purchaseRequested}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onRequest(index)
                        setNotice(t.purchaseNotice(material.name))
                      }}
                      className={cn(demoButton.primary, 'py-2')}
                    >
                      <ShoppingCart aria-hidden="true" className="size-4" />
                      {t.requestPurchase}
                    </button>
                  ))}
              </div>
            </li>
          )
        })}
      </ul>

      {/* ─── Aviso y botón de reiniciar ─── */}
      <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
        <Notice>{notice}</Notice>
        <button
          type="button"
          onClick={() => {
            onReset()
            setNotice('')
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          {t.resetStock}
        </button>
      </div>
    </div>
  )
}
