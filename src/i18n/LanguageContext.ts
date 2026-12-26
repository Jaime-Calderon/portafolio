import { createContext } from 'react'
import type { Content, Language } from '../content/index.ts'

export interface LanguageContextValue {
  language: Language
  /** Textos del idioma activo. */
  content: Content
  setLanguage: (language: Language) => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
