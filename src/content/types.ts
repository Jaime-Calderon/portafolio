/**
 * Forma que deben tener los diccionarios de cada idioma (es.ts, en.ts).
 * Si agregas un campo aquí, TypeScript te pedirá llenarlo en ambos idiomas.
 */

/** Idiomas disponibles. */
export type Language = 'es' | 'en'

/** Preferencia de tema que se guarda en el navegador. */
export type ThemePreference = 'light' | 'dark' | 'system'

/** Secciones que aparecen en el menú (el inicio se enlaza desde el logo). */
export type NavKey = 'about' | 'services' | 'projects' | 'process' | 'profile' | 'contact'

/** Íconos disponibles para servicios y pasos del proceso. */
export type ServiceIcon = 'web' | 'ios' | 'android' | 'loyalty'
export type ProcessIcon = 'call' | 'proposal' | 'build' | 'delivery'

/** Encabezado común a todas las secciones. */
export interface SectionHeading {
  /** Etiqueta pequeña sobre el título. */
  eyebrow: string
  title: string
  description: string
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
  /** Enlace público. Omítelo en proyectos privados: la tarjeta lo indica y no enlaza a nada. */
  url?: string
  /** Etiqueta opcional sobre la portada, p. ej. "Destacado". */
  badge?: string
}

export interface ProcessStep {
  icon: ProcessIcon
  title: string
  description: string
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

export interface Content {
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
  nav: Record<NavKey, string>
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
  }
  services: SectionHeading & {
    items: readonly ServiceItem[]
  }
  projects: SectionHeading & {
    items: readonly ProjectItem[]
    techLabel: string
    viewProject: string
    /** Nota que muestran las tarjetas sin enlace público. */
    privateProject: string
    githubCta: string
  }
  process: SectionHeading & {
    stepLabel: string
    steps: readonly ProcessStep[]
  }
  profile: SectionHeading & {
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
    /** Espacio reservado para el formulario guiado (TODO). */
    form: { badge: string; title: string; description: string }
  }
  footer: {
    /** Recibe el año actual. */
    copyright: (year: number) => string
    backToTop: string
    githubLabel: string
    emailLabel: string
  }
}
