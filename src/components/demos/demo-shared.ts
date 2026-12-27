import { useMemo } from 'react'
import { useContent } from '../../i18n/useLanguage.ts'

/** Lo que recibe cada demo: el paso visible y cómo saltar a otro. */
export interface DemoScreenProps {
  step: number
  goTo: (step: number) => void
}

/** Formatos de dinero (pesos) y números según el idioma activo. */
export function useFormatters() {
  const locale = useContent().demos.locale
  return useMemo(() => {
    const moneyFormat = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'MXN',
      currencyDisplay: 'narrowSymbol',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
    const numberFormat = new Intl.NumberFormat(locale)
    return {
      money: (value: number) => moneyFormat.format(value),
      number: (value: number) => numberFormat.format(value),
    }
  }, [locale])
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
