import type { DemoId } from './demos.ts'

/**
 * Forma de los textos del menú y de la página principal (portada, proyectos, perfil, contacto…).
 * Si agregas un campo aquí, TypeScript te pide llenarlo en es/sections.ts y en en/sections.ts.
 */

// ─── Opciones generales ───

/** Idiomas disponibles. */
export type Language = 'es' | 'en'

/** Preferencia de tema que se guarda en el navegador. */
export type ThemePreference = 'light' | 'dark' | 'system'

/** Secciones de la página principal que aparecen en el menú. */
export type NavKey = 'about' | 'services' | 'projects' | 'contact'

/** Íconos disponibles para los servicios. */
export type ServiceIcon = 'web' | 'ios' | 'android'

// ─── Piezas de las secciones ───

/** Encabezado común a todas las secciones. */
export interface SectionHeading {
  /** Etiqueta pequeña sobre el título. */
  eyebrow: string
  title: string
  description: string
}

/** Resumen de otra página en la principal, con el botón que lleva a ella. */
export interface PageTeaserText extends SectionHeading {
  cta: string
}

export interface ServiceItem {
  icon: ServiceIcon
  title: string
  description: string
  /** Etiquetas cortas (tecnologías). Puede ser una lista vacía. */
  tags: readonly string[]
}

export interface ProjectItem {
  title: string
  description: string
  tech: readonly string[]
  /** Demo interactiva que abre la tarjeta (tiene prioridad sobre `url`). */
  demo?: DemoId
  /** Enlace público. Sin `demo` ni `url`, la tarjeta se muestra como proyecto privado. */
  url?: string
  /** Etiqueta opcional sobre la portada, p. ej. "Destacado". */
  badge?: string
}

export interface EducationItem {
  degree: string
  /** Déjalo vacío ('') para ocultarlo. */
  institution: string
  status: string
  /** Resumen breve. Déjalo vacío ('') para ocultarlo. */
  description: string
}

export interface ExperienceItem {
  role: string
  period: string
  description: string
}

export interface SkillGroup {
  category: string
  items: readonly string[]
}

export interface CertificationItem {
  title: string
  detail: string
}

// ─── Todas las secciones ───

/** Textos de las secciones del sitio, en el orden en que aparecen en la página. */
export interface SiteSections {
  /** Título de la pestaña y descripción para buscadores. */
  meta: { title: string; description: string }
  /** Textos para lectores de pantalla (no siempre visibles). */
  a11y: {
    skipToContent: string
    mainNav: string
    openMenu: string
    closeMenu: string
    homeLink: string
    opensInNewTab: string
  }
  nav: Record<NavKey, string> & {
    /** La página principal y, dentro de ella, su primera pantalla. */
    home: string
    top: string
    /** Título de la lista de secciones en el menú del celular. */
    sectionsLabel: string
  }
  controls: {
    languageLabel: string
    themeLabel: string
    themeOptions: Record<ThemePreference, string>
  }
  hero: {
    greeting: string
    tagline: string
    ctaProjects: string
    ctaServices: string
    ctaCv: string
    /** Aviso que aparece si el PDF del CV todavía no existe. */
    cvUnavailable: string
  }
  about: SectionHeading & {
    locationLabel: string
    location: string
    languagesLabel: string
    servicesLabel: string
    servicesLink: string
    /** Enlace a la página del perfil. */
    profileLink: string
  }
  services: SectionHeading & {
    /** Bloque antes de las tarjetas: lo que la tecnología puede hacer por un negocio. `cta` abre las demos. */
    custom: { title: string; description: string; items: readonly string[]; cta: string }
    items: readonly ServiceItem[]
  }
  projects: SectionHeading & {
    items: readonly ProjectItem[]
    techLabel: string
    viewProject: string
    viewDemo: string
    /** Nota que muestran las tarjetas sin demo ni enlace público. */
    privateProject: string
    githubCta: string
  }
  profile: SectionHeading & {
    /** Nombre en el menú: el perfil tiene su propia página. */
    open: string
    education: { title: string; items: readonly EducationItem[] }
    experience: { title: string; items: readonly ExperienceItem[] }
    skills: { title: string; groups: readonly SkillGroup[] }
    certifications: { title: string; items: readonly CertificationItem[] }
  }
  contact: SectionHeading & {
    emailLabel: string
    emailCta: string
    copyCta: string
    copied: string
    /** Invitación a la página "Cotizar". */
    quote: { title: string; description: string; cta: string }
  }
  footer: {
    /** Recibe el año actual. */
    copyright: (year: number) => string
    backToTop: string
    githubLabel: string
    emailLabel: string
  }
}
