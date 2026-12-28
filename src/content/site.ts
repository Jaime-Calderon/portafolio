import type { DemoId, Language, NavKey } from './types/index.ts'

/**
 * Datos que NO cambian con el idioma.
 * Los textos traducibles están en las carpetas es/ y en/.
 */
export const site = {
  name: 'Jaime Calderón',
  initials: 'JC',
  // Correo de contacto (el mismo de tu CV).
  email: 'jcalderondo02@gmail.com',
  // TODO: reemplazar USUARIO-POR-CONFIRMAR por tu usuario de GitHub.
  githubUrl: 'https://github.com/USUARIO-POR-CONFIRMAR',
  // PDF del CV. Para actualizarlo, reemplaza public/cv-jaime-calderon.pdf con el mismo nombre.
  cvUrl: '/cv-jaime-calderon.pdf',
  // Lenguajes de programación (se muestran en "Sobre mí" y en "Perfil").
  // Python y C++ vienen de tu CV; Swift, de tus apps con SwiftUI.
  // TODO: confirmar JavaScript, TypeScript, Kotlin, HTML y CSS (los supuse por tus servicios).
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
 * Anclas de cada sección (/#proyectos, /#contacto…).
 * No cambian con el idioma para que los enlaces compartidos sigan funcionando.
 */
export const sectionIds = {
  home: 'inicio',
  about: 'sobre-mi',
  services: 'servicios',
  projects: 'proyectos',
  process: 'proceso',
  profile: 'perfil',
  contact: 'contacto',
} as const satisfies Record<NavKey | 'home', string>

/** Id del contenido principal (destino del enlace "Saltar al contenido"). */
export const mainContentId = 'contenido'

/** Orden de las secciones en el menú. */
export const navOrder: readonly NavKey[] = [
  'about',
  'services',
  'projects',
  'process',
  'profile',
  'contact',
]

/**
 * Anclas de las demos interactivas (/#demo-punto-de-venta…). Abren la pantalla de demos.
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
