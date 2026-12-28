import '@fontsource-variable/plus-jakarta-sans'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { LanguageProvider } from './i18n/LanguageProvider.tsx'
import './index.css'
import { ThemeProvider } from './theme/ThemeProvider.tsx'

// Punto de arranque: carga la tipografía y los estilos, y monta la página con el idioma y el tema
// disponibles para todos los componentes.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </LanguageProvider>
  </StrictMode>,
)
