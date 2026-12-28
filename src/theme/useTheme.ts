import { use } from 'react'
import { ThemeContext } from './ThemeContext.ts'

/** Tema elegido, tema que se ve y la función para cambiarlo. */
export function useTheme() {
  const value = use(ThemeContext)
  if (!value) throw new Error('useTheme debe usarse dentro de <ThemeProvider>.')
  return value
}
