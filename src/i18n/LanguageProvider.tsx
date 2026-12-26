import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { DEFAULT_LANGUAGE, dictionaries, isLanguage, type Language } from '../content/index.ts'
import { STORAGE_KEYS, readStorage, writeStorage } from '../lib/storage.ts'
import { LanguageContext } from './LanguageContext.ts'

/** Preferencia guardada → idioma del navegador → idioma por defecto. */
function getInitialLanguage(): Language {
  const stored = readStorage(STORAGE_KEYS.language)
  if (isLanguage(stored)) return stored

  const preferred = navigator.languages.length > 0 ? navigator.languages : [navigator.language]
  for (const tag of preferred) {
    const base = tag.toLowerCase().split('-')[0]
    if (isLanguage(base)) return base
  }
  return DEFAULT_LANGUAGE
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)
  const content = dictionaries[language]

  // Solo se guarda cuando la persona elige un idioma explícitamente.
  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    writeStorage(STORAGE_KEYS.language, next)
  }, [])

  // Mantiene <html lang>, el título de la pestaña y la descripción en el idioma activo.
  useEffect(() => {
    document.documentElement.lang = language
    document.title = content.meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content.meta.description)
  }, [language, content])

  const value = useMemo(
    () => ({ language, content, setLanguage }),
    [language, content, setLanguage],
  )

  return <LanguageContext value={value}>{children}</LanguageContext>
}
