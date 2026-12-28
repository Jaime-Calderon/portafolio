import { useMemo } from 'react'
import { useContent } from '../i18n/useLanguage.ts'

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
