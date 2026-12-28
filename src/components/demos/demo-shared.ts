import { useMemo } from 'react'
import { useContent } from '../../i18n/useLanguage.ts'

/** Lo que recibe cada demo: el paso visible y cómo saltar a otro. */
export interface DemoScreenProps {
  step: number
  goTo: (step: number) => void
}

/** Formatos de dinero (pesos), números y porcentajes según el idioma activo. */
export function useFormatters() {
  const locale = useContent().demos.locale
  return useMemo(() => {
    const currency = { style: 'currency', currency: 'MXN', currencyDisplay: 'narrowSymbol' } as const
    const moneyFormat = new Intl.NumberFormat(locale, {
      ...currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
    const signedMoneyFormat = new Intl.NumberFormat(locale, {
      ...currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      signDisplay: 'exceptZero',
    })
    // Para ejes y etiquetas cortas: $3.1 mil / $3.1K.
    const compactMoneyFormat = new Intl.NumberFormat(locale, {
      ...currency,
      notation: 'compact',
      maximumFractionDigits: 1,
    })
    const numberFormat = new Intl.NumberFormat(locale)
    const percentFormat = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 })
    const signedPercentFormat = new Intl.NumberFormat(locale, {
      style: 'percent',
      maximumFractionDigits: 1,
      signDisplay: 'exceptZero',
    })
    return {
      money: (value: number) => moneyFormat.format(value),
      signedMoney: (value: number) => signedMoneyFormat.format(value),
      compactMoney: (value: number) => compactMoneyFormat.format(value),
      number: (value: number) => numberFormat.format(value),
      /** Recibe una proporción: 0.25 → 25 %. */
      percent: (ratio: number) => percentFormat.format(ratio),
      signedPercent: (ratio: number) => signedPercentFormat.format(ratio),
    }
  }, [locale])
}

/** Cambio relativo contra un valor anterior (0.08 = +8 %). */
export function relativeChange(current: number, previous: number) {
  return previous === 0 ? 0 : (current - previous) / previous
}

/** Clases de los botones pequeños dentro de las demos. */
export const demoButton = {
  primary:
    'inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-600/20 transition hover:shadow-lg hover:shadow-violet-600/30 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none',
  secondary:
    'inline-flex items-center justify-center gap-2 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-45',
  chip: 'rounded-full border px-3 py-1.5 text-sm font-semibold transition',
  chipOn: 'border-transparent bg-brand text-white shadow-sm shadow-violet-600/20',
  chipOff: 'border-line bg-surface text-ink-soft hover:border-accent/50 hover:text-accent',
}

/** Campos de texto, números y listas dentro de las demos. */
export const demoField =
  'mt-1 block w-full min-w-0 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink placeholder:font-normal placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-60'
