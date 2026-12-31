import { navOrder, sectionIds } from '../../content/index.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { pageHref, usePage } from '../../lib/page-route.ts'

export interface NavLink {
  href: string
  label: string
  /** 'page' marca la página que se está viendo; 'true', la sección de la principal. */
  current: 'page' | 'true' | undefined
}

const navIds = navOrder.map((key) => sectionIds[key])

/** Los enlaces del menú: las páginas del sitio y, aparte, las secciones de la principal. */
export function useNavLinks() {
  const { nav, included, demos, faq, profile, quote } = useContent()
  const page = usePage()
  const activeId = useActiveSection(navIds)

  const toPage = (key: keyof typeof pageHref, label: string): NavLink => ({
    href: pageHref[key],
    label,
    current: page === key ? 'page' : undefined,
  })

  return {
    home: toPage('home', nav.home),
    pages: [
      toPage('included', included.open),
      toPage('demos', demos.open),
      toPage('faq', faq.open),
      toPage('profile', profile.open),
    ],
    quote: toPage('quote', quote.open),
    sections: navOrder.map((key): NavLink => ({
      href: `#${sectionIds[key]}`,
      label: nav[key],
      current: page === 'home' && sectionIds[key] === activeId ? 'true' : undefined,
    })),
  }
}

export type NavLinks = ReturnType<typeof useNavLinks>
