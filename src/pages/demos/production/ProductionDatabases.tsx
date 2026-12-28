import { Plus, RefreshCw, Search } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton, demoField } from '../demo-shared.ts'
import { normalize, sum } from './production-model.ts'
import { Notice } from './production-ui.tsx'

interface ProductionDatabasesProps {
  lots: readonly (readonly number[])[]
  /** Nombres agregados en la demo, por tabla. */
  extraRows: readonly (readonly string[])[]
  onAddRecord: (table: number, name: string) => void
}

/** Catálogos en un solo lugar: clientes, proveedores, productos y materiales (estos salen del almacén). */
export function ProductionDatabases({ lots, extraRows, onAddRecord }: ProductionDatabasesProps) {
  const t = useContent().demos.apps.production
  const { number } = useFormatters()
  const [table, setTable] = useState(0)
  const [query, setQuery] = useState('')
  const [name, setName] = useState('')
  const [notice, setNotice] = useState('')

  // ─── Tabla elegida y sus filas ───
  const isMaterials = table === t.databases.length
  const database = t.databases[table]
  const tabs = [...t.databases.map((item) => item.name), t.materialsTable.name]
  const tableName = tabs[table] ?? ''
  const columns = isMaterials ? t.materialsTable.columns : (database?.columns ?? [])
  const rows: (readonly string[])[] = isMaterials
    ? t.materials.map((material, index) => {
        const quantities = lots[index] ?? []
        return [
          material.name,
          `${number(sum(quantities))} ${material.unit}`,
          `${number(material.min)} ${material.unit}`,
          material.lots
            .filter((_, lotIndex) => (quantities[lotIndex] ?? 0) > 0)
            .map((lot) => lot.code)
            .join(', ') || '—',
        ]
      })
    : [
        ...[...(extraRows[table] ?? [])].reverse().map((extra) => [extra, ...columns.slice(1).map(() => '—')]),
        ...(database?.rows ?? []),
      ]

  // ─── Búsqueda ───
  const search = normalize(query.trim())
  const filtered = search === '' ? rows : rows.filter((row) => row.some((cell) => normalize(cell).includes(search)))

  // ─── Agregar un registro ───
  const add = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const clean = name.trim()
    if (clean === '' || isMaterials) return
    onAddRecord(table, clean)
    setNotice(t.recordAdded(clean))
    setName('')
    setQuery('')
  }

  return (
    <div>
      {/* ─── Pestañas de tablas ─── */}
      <fieldset>
        <legend className="sr-only">{t.databasesLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              type="button"
              aria-pressed={table === index}
              onClick={() => {
                setTable(index)
                setQuery('')
                setNotice('')
              }}
              className={cn(demoButton.chip, table === index ? demoButton.chipOn : demoButton.chipOff)}
            >
              {tab}
            </button>
          ))}
        </div>
      </fieldset>

      {/* ─── Buscador ─── */}
      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <label className="relative block min-w-0 grow basis-56 text-xs font-semibold text-muted @xl:max-w-xs">
          {t.searchLabel}
          <Search aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-3 size-4 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.searchPlaceholder(tableName)}
            className={cn(demoField, 'pl-9')}
          />
        </label>
        <p className="text-sm text-muted" aria-live="polite">
          {t.recordsCount(filtered.length)}
        </p>
      </div>

      {/* ─── Tabla ─── */}
      <table className="mt-3 w-full text-xs @md:text-sm">
        <thead>
          <tr className="border-b border-line text-xs text-muted">
            {columns.map((column, index) => (
              <th key={column} scope="col" className={cn('py-2 text-left font-semibold', index > 0 && 'pl-3')}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`} className="border-b border-line/60">
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th key={cellIndex} scope="row" className="py-2 text-left font-medium text-ink">
                    {cell}
                  </th>
                ) : (
                  <td key={cellIndex} className="py-2 pl-3 text-ink-soft">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <p className="py-6 text-center text-sm text-muted">{t.noResults}</p>}

      {/* ─── Formulario para agregar (los materiales salen del almacén) ─── */}
      {isMaterials ? (
        <p className="mt-4 flex items-start gap-2 rounded-lg bg-surface-muted px-3 py-2.5 text-sm text-ink-soft">
          <RefreshCw aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
          {t.materialsAuto}
        </p>
      ) : (
        <form onSubmit={add} className="mt-4 rounded-xl bg-surface-muted p-3">
          <p className="text-sm font-semibold text-ink">{t.newRecord}</p>
          <div className="mt-1 flex flex-wrap items-end gap-2">
            <label className="min-w-0 grow basis-48 text-xs font-semibold text-muted">
              {t.newRecordLabel}
              <input
                type="text"
                maxLength={50}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={demoField}
              />
            </label>
            <button type="submit" disabled={name.trim() === ''} className={cn(demoButton.primary, 'py-2')}>
              <Plus aria-hidden="true" className="size-4" />
              {t.save}
            </button>
          </div>
        </form>
      )}
      <div className="mt-2">
        <Notice>{notice}</Notice>
      </div>
    </div>
  )
}
