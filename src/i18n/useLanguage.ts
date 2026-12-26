import { use } from 'react'
import { LanguageContext } from './LanguageContext.ts'

export function useLanguage() {
  const value = use(LanguageContext)
  if (!value) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>.')
  return value
}

/** Atajo para leer los textos del idioma activo. */
export function useContent() {
  return useLanguage().content
}
