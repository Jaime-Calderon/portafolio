import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { mainContentId, pageTitleIds, site } from '../../content/index.ts'
import { useScrolled } from '../../hooks/useScrolled.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { usePage } from '../../lib/page-route.ts'
import { LanguageToggle } from '../controls/LanguageToggle.tsx'
import { ThemeSelector } from '../controls/ThemeSelector.tsx'
import { ButtonLink } from '../ui/Button.tsx'
import { Monogram } from '../ui/Monogram.tsx'
import { DesktopNav } from './DesktopNav.tsx'
import { MobileMenu } from './MobileMenu.tsx'
import { useNavLinks } from './useNavLinks.ts'

const MOBILE_MENU_ID = 'menu-movil'

/**
 * Menú fijo arriba, el mismo en todas las páginas: logo, enlaces, idioma, tema y "Cotizar".
 * Marca lo que se está viendo. En celular los enlaces se esconden en un menú desplegable.
 */
export function Header() {
  const t = useContent()
  const page = usePage()
  const links = useNavLinks()
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  // Cierra el menú móvil con Escape, tocando fuera de él o al pasar a tamaño escritorio.
  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onBreakpoint = () => {
      if (desktop.matches) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [menuOpen])

  return (
    <>
      {/* Velo que oscurece la página mientras el menú móvil está abierto. */}
      {menuOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-canvas/70 backdrop-blur-sm lg:hidden"
        />
      )}
      <header
        ref={headerRef}
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
          menuOpen
            ? 'border-line bg-canvas'
            : scrolled || page !== 'home'
              ? 'border-line bg-canvas/80 backdrop-blur-xl'
              : 'border-transparent',
          // Las otras páginas traen su propia barra de desplazamiento: aparta su ancho para que el menú no brinque.
          page !== 'home' && 'overflow-hidden [scrollbar-gutter:stable]',
        )}
      >
        <a
          href={`#${mainContentId}`}
          onClick={(event) => {
            // En las otras páginas cambiar la dirección las cerraría: solo se mueve el foco.
            if (page === 'home') return
            event.preventDefault()
            document.getElementById(pageTitleIds[page])?.focus()
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-60 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-lg"
        >
          {t.a11y.skipToContent}
        </a>

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href={links.home.href}
            onClick={() => setMenuOpen(false)}
            aria-label={t.a11y.homeLink}
            className="flex items-center gap-2.5 rounded-xl"
          >
            <Monogram />
            <span className="text-base font-bold tracking-tight whitespace-nowrap text-ink">{site.name}</span>
          </a>

          <DesktopNav links={links} />

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <div className="hidden lg:block">
              <ThemeSelector />
            </div>
            <ButtonLink
              href={links.quote.href}
              aria-current={links.quote.current}
              className="aria-[current=page]:ring-2 aria-[current=page]:ring-accent/60 max-lg:hidden"
            >
              {links.quote.label}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls={MOBILE_MENU_ID}
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface/70 text-ink transition-colors hover:text-accent lg:hidden"
            >
              {menuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>

        <MobileMenu id={MOBILE_MENU_ID} isOpen={menuOpen} links={links} onNavigate={() => setMenuOpen(false)} />
      </header>
    </>
  )
}
