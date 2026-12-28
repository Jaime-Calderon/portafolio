import { useState } from 'react'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import type { ProductSales } from './pos-model.ts'

type SortKey = 'pieces' | 'revenue'

/** Platillos vendidos, ordenados por piezas o por ingreso. */
export function PosProducts({ products }: { products: readonly ProductSales[] }) {
  const t = useContent().demos.apps.pos
  const { money, number, percent } = useFormatters()
  const [sortBy, setSortBy] = useState<SortKey>('pieces')
  const sortedProducts = [...products].sort((a, b) => b[sortBy] - a[sortBy])

  return (
    <section className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-semibold text-ink">{t.productsTitle}</h4>
        <fieldset>
          <legend className="sr-only">{t.sortBy}</legend>
          <div className="flex items-center gap-1.5">
            <span aria-hidden="true" className="text-xs text-muted">
              {t.sortBy}
            </span>
            {(['pieces', 'revenue'] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={sortBy === option}
                onClick={() => setSortBy(option)}
                className={cn(
                  demoButton.chip,
                  'px-2.5 py-1 text-xs',
                  sortBy === option ? demoButton.chipOn : demoButton.chipOff,
                )}
              >
                {t.sortOptions[option]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <table className="mt-3 w-full text-xs @md:text-sm">
        <thead>
          <tr className="border-b border-line text-xs text-muted">
            <th scope="col" className="py-2 text-left font-semibold">
              {t.productColumns.product}
            </th>
            <th scope="col" className="py-2 pl-2 text-right font-semibold">
              {t.productColumns.pieces}
            </th>
            <th scope="col" className="py-2 pl-2 text-right font-semibold">
              {t.productColumns.revenue}
            </th>
            <th scope="col" className="py-2 pl-2 text-right font-semibold">
              {t.productColumns.share}
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedProducts.map((product) => (
            <tr key={product.id} className="border-b border-line/60">
              <th scope="row" className="py-1.5 text-left font-medium text-ink">
                {product.name}
              </th>
              <td
                className={cn(
                  'py-1.5 pl-2 text-right tabular-nums',
                  sortBy === 'pieces' ? 'font-semibold text-ink' : 'text-ink-soft',
                )}
              >
                {number(product.pieces)}
              </td>
              <td
                className={cn(
                  'py-1.5 pl-2 text-right tabular-nums',
                  sortBy === 'revenue' ? 'font-semibold text-ink' : 'text-ink-soft',
                )}
              >
                {money(product.revenue)}
              </td>
              <td className="py-1.5 pl-2 text-right text-muted tabular-nums">{percent(product.share)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
