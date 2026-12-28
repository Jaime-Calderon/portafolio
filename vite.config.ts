import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { sections as es } from './src/content/es/sections.ts'

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

/**
 * Inserta el título y la descripción de src/content/es/sections.ts en index.html,
 * para que buscadores y vistas previas de enlaces los vean sin ejecutar JavaScript.
 * En el navegador, LanguageProvider los actualiza al idioma activo.
 */
function contentMeta(): Plugin {
  return {
    name: 'content-meta',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html
          .replaceAll('%CONTENT_TITLE%', escapeHtml(es.meta.title))
          .replaceAll('%CONTENT_DESCRIPTION%', escapeHtml(es.meta.description)),
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), contentMeta()],
  // Sin sourcemaps: en producción solo se publica código minificado, no el código fuente legible.
  build: { sourcemap: false },
})
