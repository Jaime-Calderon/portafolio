import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { ThemePreference } from '../content/index.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { STORAGE_KEYS, readStorage, writeStorage } from '../lib/storage.ts'
import { ThemeContext, type ResolvedTheme } from './ThemeContext.ts'

const THEMES: readonly string[] = ['light', 'dark', 'system'] satisfies ThemePreference[]

function isThemePreference(value: unknown): value is ThemePreference {
  return typeof value === 'string' && THEMES.includes(value)
}

/** Preferencia guardada; si no hay, automático (sigue al sistema). */
function getInitialTheme(): ThemePreference {
  const stored = readStorage(STORAGE_KEYS.theme)
  return isThemePreference(stored) ? stored : 'system'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemePreference>(getInitialTheme)
  const systemPrefersDark = useMediaQuery('(prefers-color-scheme: dark)')
  const resolvedTheme: ResolvedTheme =
    theme === 'system' ? (systemPrefersDark ? 'dark' : 'light') : theme

  const setTheme = useCallback((next: ThemePreference) => {
    setThemeState(next)
    writeStorage(STORAGE_KEYS.theme, next)
  }, [])

  // Aplica la clase .dark y pinta la barra del navegador móvil con el fondo del tema.
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', resolvedTheme === 'dark')
    const canvas = getComputedStyle(root).getPropertyValue('--canvas').trim()
    if (canvas) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', canvas)
  }, [resolvedTheme])

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  )

  return <ThemeContext value={value}>{children}</ThemeContext>
}
