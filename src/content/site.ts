import type { DemoId, Language } from './types/index.ts'

/**
 * Datos que NO cambian con el idioma.
 * Los textos traducibles están en las carpetas es/ y en/.
 */
export const site = {
  name: 'Jaime Calderón',
  initials: 'JC',
  // Correo de contacto.
  email: 'jcalderondo02@gmail.com',
  // Domicilio que sale en el aviso de privacidad.
  legalAddress: 'Ciudad de México, México',
  githubUrl: 'https://github.com/Jaime-Calderon',
  // PDF del CV: guárdalo como public/cv-jaime-calderon.pdf. Mientras no exista, el botón avisa que pronto estará.
  cvUrl: '/cv-jaime-calderon.pdf',
  // Lenguajes de programación (se muestran en "Sobre mí" y en "Perfil").
  programmingLanguages: [
    'Swift',
    'Python',
    'C++',
    'JavaScript',
    'TypeScript',
    'Kotlin',
    'HTML',
    'CSS',
  ],
} as const

/** Opciones del selector de idioma: código, etiqueta corta y nombre en su propio idioma. */
export const languageOptions: readonly { code: Language; label: string; name: string }[] = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
]

/**
 * Anclas de las secciones de la página principal (/#proyectos, /#contacto…).
 * No cambian con el idioma para que los enlaces compartidos sigan funcionando.
 */
export const sectionIds = {
  home: 'inicio',
  about: 'sobre-mi',
  services: 'servicios',
  projects: 'proyectos',
  contact: 'contacto',
} as const

/**
 * Anclas de las otras páginas (/#que-incluye, /#cotizar…); las demos tienen las suyas más abajo.
 * Ningún elemento debe llevar uno de estos ids: el navegador movería la página principal hacia él.
 */
export const pageIds = {
  included: 'que-incluye',
  faq: 'preguntas',
  // Antes era una sección de la principal: con la misma ancla, los enlaces viejos abren la página.
  profile: 'perfil',
  quote: 'cotizar',
  privacy: 'privacidad',
} as const

/** Ancla de los servicios por área: abre "Qué incluye" en esa parte. Tampoco debe llevarla ningún elemento. */
export const catalogId = 'servicios-por-area'
export const catalogTitleId = 'servicios-por-area-titulo'

/** Id del contenido principal (destino del enlace "Saltar al contenido"). */
export const mainContentId = 'contenido'

/** Ids de los títulos de las otras páginas; reciben el foco al abrirlas. */
export const pageTitleIds = {
  included: 'que-incluye-titulo',
  demos: 'demos-titulo',
  faq: 'preguntas-titulo',
  profile: 'perfil-titulo',
  quote: 'cotizar-titulo',
  privacy: 'privacidad-titulo',
} as const

/**
 * Anclas de las demos interactivas (/#demo-punto-de-venta…). Abren la página de demos.
 * Igual que las secciones, no cambian con el idioma.
 */
export const demoIds = {
  pos: 'demo-punto-de-venta',
  production: 'demo-produccion',
  booking: 'demo-citas',
  rewards: 'demo-recompensas',
} as const satisfies Record<DemoId, string>

/** Se agrega al ancla de una demo para abrir su pestaña de características: #demo-produccion/caracteristicas. */
export const demoFeaturesSlug = 'caracteristicas'

/** Orden de las demos en su pantalla. */
export const demoOrder: readonly DemoId[] = ['pos', 'production', 'booking', 'rewards']
