import { ArrowDownRight, ArrowRight, ArrowUpRight, ChartColumn, Table2 } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

/*
 * Piezas de gráficas de las demos. Colores: las variables --chart-* de index.css
 * (revisadas con un validador de daltonismo y contraste). El texto siempre usa los
 * colores de texto del sitio, nunca el color de una serie.
 */

/** Cambio contra el periodo anterior: `ratio` decide la flecha y el color. */
export interface StatDelta {
  ratio: number
  text: string
  /** Contra qué se compara, p. ej. "vs. el turno anterior". */
  against: string
}

function DeltaLine({ delta }: { delta: StatDelta }) {
  const direction = delta.ratio > 0 ? 'up' : delta.ratio < 0 ? 'down' : 'flat'
  const Icon = direction === 'up' ? ArrowUpRight : direction === 'down' ? ArrowDownRight : ArrowRight
  return (
    <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs">
      <span
        className={cn(
          'inline-flex items-center gap-0.5 font-semibold',
          direction === 'up' && 'text-chart-up',
          direction === 'down' && 'text-chart-down',
          direction === 'flat' && 'text-muted',
        )}
      >
        <Icon aria-hidden="true" className="size-3.5" />
        {delta.text}
      </span>
      <span className="text-muted">{delta.against}</span>
    </p>
  )
}

interface StatTileProps {
  label: string
  value: string
  delta?: StatDelta
  detail?: ReactNode
  /** Cifra principal de la vista (solo una por pantalla): grande y sin recuadro. */
  hero?: boolean
}

/** Tarjeta con una cifra: etiqueta, valor y, si hay, comparación. */
export function StatTile({ label, value, delta, detail, hero }: StatTileProps) {
  return (
    <div className={cn('min-w-0', !hero && 'rounded-xl border border-line bg-surface p-4')}>
      <p className="text-sm font-medium text-muted">{label}</p>
      <p className={cn('mt-1 font-bold tracking-tight text-ink', hero ? 'text-5xl' : 'text-2xl')}>{value}</p>
      {delta && <DeltaLine delta={delta} />}
      {detail && <p className="mt-1 text-xs text-muted">{detail}</p>}
    </div>
  )
}

export interface ColumnDatum {
  key: number | string
  /** Etiqueta del eje: 15:00, Lun, Sem. 2… */
  label: string
  value: number
  valueText: string
}

interface ColumnChartProps {
  title: string
  /** Encabezados de la vista de tabla. */
  axisLabel: string
  valueLabel: string
  data: readonly ColumnDatum[]
  /** Formato corto para el eje y la etiqueta del pico. */
  formatTick: (value: number) => string
  peakLabel: string
  showTableLabel: string
  showChartLabel: string
}

/** Marcas del eje: unas 4 divisiones con números redondos (1, 2, 2.5 o 5 × 10ⁿ). */
function niceTicks(max: number) {
  if (max <= 0) return [0, 1]
  const rough = max / 4
  const magnitude = 10 ** Math.floor(Math.log10(rough))
  const normalized = rough / magnitude
  const step =
    (normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 2.5 ? 2.5 : normalized <= 5 ? 5 : 10) * magnitude
  const count = Math.ceil(max / step)
  return Array.from({ length: count + 1 }, (_, index) => index * step)
}

/**
 * Gráfica de columnas de una sola serie: el pico en color, el resto en gris.
 * Cada columna muestra su valor al pasar el mouse, con el teclado o al tocarla,
 * y la gráfica se puede ver como tabla.
 */
export function ColumnChart({
  title,
  axisLabel,
  valueLabel,
  data,
  formatTick,
  peakLabel,
  showTableLabel,
  showChartLabel,
}: ColumnChartProps) {
  const [asTable, setAsTable] = useState(false)
  const [pinned, setPinned] = useState<number | null>(null)
  const max = Math.max(0, ...data.map((datum) => datum.value))
  const ticks = niceTicks(max)
  const top = ticks[ticks.length - 1] ?? 1
  const peak = max > 0 ? data.findIndex((datum) => datum.value === max) : -1
  // Con muchas columnas, en pantallas angostas solo se ve una etiqueta sí y una no.
  const thinLabels = data.length > 7

  return (
    <figure className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <figcaption className="font-semibold text-ink">{title}</figcaption>
        <button
          type="button"
          onClick={() => setAsTable((value) => !value)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          {asTable ? (
            <ChartColumn aria-hidden="true" className="size-4" />
          ) : (
            <Table2 aria-hidden="true" className="size-4" />
          )}
          {asTable ? showChartLabel : showTableLabel}
        </button>
      </div>

      {asTable ? (
        <table className="mt-3 w-full text-sm">
          <thead>
            <tr className="border-b border-line text-xs text-muted">
              <th scope="col" className="py-2 text-left font-semibold">
                {axisLabel}
              </th>
              <th scope="col" className="py-2 text-right font-semibold">
                {valueLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((datum, index) => (
              <tr key={datum.key} className="border-b border-line/60">
                <th scope="row" className="py-1.5 text-left font-medium text-ink-soft">
                  {datum.label}
                  {index === peak && (
                    <span className="ml-2 rounded-full bg-accent-soft px-1.5 py-0.5 text-[0.65rem] font-semibold text-accent-soft-ink">
                      {peakLabel}
                    </span>
                  )}
                </th>
                <td className="py-1.5 text-right text-ink tabular-nums">{datum.valueText}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="mt-2">
          {/* pt-10: espacio arriba para la etiqueta del pico y los recuadros con el valor. */}
          <div className="relative h-56 pt-10">
            <div className="relative ml-12 h-full">
              {ticks.map((tick) => (
                <div
                  key={tick}
                  aria-hidden="true"
                  className="absolute inset-x-0 border-t border-line"
                  style={{ bottom: `${(tick / top) * 100}%` }}
                >
                  <span className="absolute right-full mr-2 -translate-y-1/2 text-[0.7rem] whitespace-nowrap text-muted">
                    {formatTick(tick)}
                  </span>
                </div>
              ))}
              <ul className="relative flex h-full items-end">
                {data.map((datum, index) => {
                  const height = (datum.value / top) * 100
                  const isPeak = index === peak
                  const isPinned = pinned === index
                  return (
                    <li key={datum.key} className="group relative flex h-full min-w-0 flex-1 justify-center">
                      {/* El botón ocupa toda la columna: es más fácil de atinar que la barra. */}
                      <button
                        type="button"
                        aria-label={`${datum.label}: ${datum.valueText}`}
                        onClick={() => setPinned(isPinned ? null : index)}
                        className="flex h-full w-full items-end justify-center rounded-md outline-none focus-visible:bg-accent/5 focus-visible:ring-2 focus-visible:ring-accent/50"
                      >
                        <span
                          className={cn(
                            'w-full max-w-6 rounded-t-[4px] transition-[height] duration-500',
                            isPeak ? 'bg-chart-1' : 'bg-chart-muted',
                          )}
                          style={{ height: `${height}%` }}
                        />
                      </button>
                      {isPeak && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            'pointer-events-none absolute text-[0.7rem] font-semibold whitespace-nowrap text-ink transition-opacity',
                            isPinned ? 'opacity-0' : 'group-focus-within:opacity-0 group-hover:opacity-0',
                          )}
                          style={{ bottom: `calc(${height}% + 4px)` }}
                        >
                          {formatTick(datum.value)}
                        </span>
                      )}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'pointer-events-none absolute z-10 rounded-lg border border-line bg-surface px-2 py-1 text-xs whitespace-nowrap shadow-lg transition-opacity',
                          isPinned ? 'opacity-100' : 'opacity-0 group-focus-within:opacity-100 group-hover:opacity-100',
                          index === 0 ? 'left-0' : index === data.length - 1 ? 'right-0' : 'left-1/2 -translate-x-1/2',
                        )}
                        style={{ bottom: `calc(${height}% + 6px)` }}
                      >
                        <span className="text-muted">{datum.label}</span>{' '}
                        <span className="font-semibold text-ink">{datum.valueText}</span>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
          <ul aria-hidden="true" className="mt-2 ml-12 flex">
            {data.map((datum, index) => (
              <li
                key={datum.key}
                className={cn(
                  'min-w-0 flex-1 text-center text-[0.7rem] whitespace-nowrap text-muted',
                  thinLabels && index % 2 === 1 && '@max-md:invisible',
                )}
              >
                {datum.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  )
}

export interface RankedItem {
  key: string
  label: string
  detail?: string
  value: number
  valueText: string
}

/** Barras horizontales ordenadas de mayor a menor, con el valor en la punta. */
export function RankedBars({ items }: { items: readonly RankedItem[] }) {
  const max = Math.max(1, ...items.map((item) => item.value))
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.key}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-medium text-ink">{item.label}</span>
            {item.detail && <span className="text-xs text-muted">{item.detail}</span>}
          </div>
          <div className="mt-1 flex items-center gap-2">
            {/* 75 % como máximo: deja lugar para el valor junto a la barra más larga. */}
            <span
              aria-hidden="true"
              className="h-2.5 min-w-0.5 rounded-r-[4px] bg-chart-1 transition-[width] duration-500"
              style={{ width: `${(item.value / max) * 75}%` }}
            />
            <span className="text-sm font-semibold whitespace-nowrap text-ink">{item.valueText}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

export interface Segment {
  key: string
  label: string
  value: number
  valueText: string
  shareText: string
  /** Clase de fondo de la serie, p. ej. bg-chart-1. */
  colorClass: string
}

/** Partes de un total: barra delgada segmentada y, abajo, la lista con montos. */
export function SegmentedBar({ segments }: { segments: readonly Segment[] }) {
  return (
    <div>
      <div aria-hidden="true" className="flex h-2 gap-0.5 overflow-hidden rounded-full">
        {segments
          .filter((segment) => segment.value > 0)
          .map((segment) => (
            <span
              key={segment.key}
              className={cn('h-full transition-[flex-grow] duration-500', segment.colorClass)}
              style={{ flexGrow: segment.value, flexBasis: 0 }}
            />
          ))}
      </div>
      <ul className="mt-3 space-y-1.5 text-sm">
        {segments.map((segment) => (
          <li key={segment.key} className="flex items-center gap-2">
            <span aria-hidden="true" className={cn('size-2.5 shrink-0 rounded-sm', segment.colorClass)} />
            <span className="min-w-0 flex-1 text-ink-soft">{segment.label}</span>
            <span className="text-xs text-muted">{segment.shareText}</span>
            <span className="w-20 text-right font-semibold text-ink tabular-nums">{segment.valueText}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
