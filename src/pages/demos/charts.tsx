import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react'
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
