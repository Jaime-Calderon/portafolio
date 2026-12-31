import { useContent } from '../../i18n/useLanguage.ts'
import { pageHref, usePage } from '../../lib/page-route.ts'

export interface NavLink {
  href: string
  label: string
  /** Marca la página que se está viendo. */
  current: 'page' | undefined
}

/** Los enlaces del menú: las páginas del sitio. */
export function useNavLinks() {
  const { nav, included, demos, faq, profile, quote } = useContent()
  const page = usePage()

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
  }
}

export type NavLinks = ReturnType<typeof useNavLinks>
