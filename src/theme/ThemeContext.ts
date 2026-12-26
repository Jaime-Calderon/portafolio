import { createContext } from 'react'
import type { ThemePreference } from '../content/index.ts'

export type ResolvedTheme = 'light' | 'dark'

export interface ThemeContextValue {
  /** Lo que eligió la persona: claro, oscuro o automático. */
  theme: ThemePreference
  /** El tema que realmente se ve (automático ya resuelto). */
  resolvedTheme: ResolvedTheme
  setTheme: (theme: ThemePreference) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
