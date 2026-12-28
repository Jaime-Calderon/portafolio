import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { mainContentId, navOrder, sectionIds, site } from '../../content/index.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useScrolled } from '../../hooks/useScrolled.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { LanguageToggle } from '../controls/LanguageToggle.tsx'
import { ThemeSelector } from '../controls/ThemeSelector.tsx'
import { Monogram } from '../ui/Monogram.tsx'

const NAV_IDS = navOrder.map((key) => sectionIds[key])
const MOBILE_MENU_ID = 'menu-movil'

/**
 * Menú fijo arriba: logo, enlaces a las secciones (marca la que se está viendo), idioma y tema.
 * En celular los enlaces se esconden en un menú desplegable.
 */
export function Header() {
  const t = useContent()
  const activeId = useActiveSection(NAV_IDS)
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

  const links = navOrder.map((key) => ({ id: sectionIds[key], label: t.nav[key] }))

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
            : scrolled
              ? 'border-line bg-canvas/80 backdrop-blur-xl'
              : 'border-transparent',
        )}
      >
        <a
          href={`#${mainContentId}`}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-60 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-lg"
        >
          {t.a11y.skipToContent}
        </a>

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href={`#${sectionIds.home}`}
            aria-label={t.a11y.homeLink}
            className="flex items-center gap-2.5 rounded-xl"
          >
            <Monogram />
            <span className="text-base font-bold tracking-tight text-ink">{site.name}</span>
          </a>

          <nav aria-label={t.a11y.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => {
                const active = link.id === activeId
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={active ? 'true' : undefined}
                      className={cn(
                        'rounded-full px-3 py-2 text-sm font-medium transition-colors',
                        active
                          ? 'bg-accent-soft text-accent-soft-ink'
                          : 'text-ink-soft hover:text-accent',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <div className="hidden lg:block">
              <ThemeSelector />
            </div>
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

        <div id={MOBILE_MENU_ID} hidden={!menuOpen} className="border-t border-line lg:hidden">
          <nav aria-label={t.a11y.mainNav} className="mx-auto max-w-6xl px-5 pt-3 pb-6 sm:px-8">
            <ul className="grid gap-1">
              {links.map((link) => {
                const active = link.id === activeId
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? 'true' : undefined}
                      className={cn(
                        'block rounded-xl px-4 py-3 text-base font-medium transition-colors',
                        active
                          ? 'bg-accent-soft text-accent-soft-ink'
                          : 'text-ink-soft hover:bg-surface hover:text-accent',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <span aria-hidden="true" className="text-sm font-medium text-muted">
                {t.controls.themeLabel}
              </span>
              <ThemeSelector showLabels />
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
