import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { ThemeSelector } from '../controls/ThemeSelector.tsx'
import { ButtonLink } from '../ui/Button.tsx'
import type { NavLink, NavLinks } from './useNavLinks.ts'

/** Menú desplegable del celular: las páginas, "Cotizar", las secciones de la principal y el tema. */
export function MobileMenu({
  id,
  isOpen,
  links,
  onNavigate,
}: {
  id: string
  isOpen: boolean
  links: NavLinks
  onNavigate: () => void
}) {
  const { a11y, nav, controls } = useContent()
  const sectionsId = `${id}-secciones`

  const item = (link: NavLink, className: string) => (
    <li key={link.href}>
      <a
        href={link.href}
        onClick={onNavigate}
        aria-current={link.current}
        className={cn(
          'block rounded-xl px-4 font-medium transition-colors',
          link.current ? 'bg-accent-soft text-accent-soft-ink' : 'text-ink-soft hover:bg-surface hover:text-accent',
          className,
        )}
      >
        {link.label}
      </a>
    </li>
  )

  return (
    // En pantallas bajitas el menú se desliza, para que nada quede fuera.
    <div
      id={id}
      hidden={!isOpen}
      className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line lg:hidden"
    >
      <nav aria-label={a11y.mainNav} className="mx-auto max-w-6xl px-5 pt-3 pb-6 sm:px-8">
        <ul className="grid gap-1">{[links.home, ...links.pages].map((link) => item(link, 'py-3 text-base'))}</ul>
        <ButtonLink
          href={links.quote.href}
          aria-current={links.quote.current}
          onClick={onNavigate}
          className="mt-3 w-full aria-[current=page]:ring-2 aria-[current=page]:ring-accent/60"
        >
          {links.quote.label}
        </ButtonLink>

        <p id={sectionsId} className="mt-5 border-t border-line px-4 pt-4 text-sm font-medium text-muted">
          {nav.sectionsLabel}
        </p>
        <ul aria-labelledby={sectionsId} className="mt-1 grid grid-cols-2 gap-x-2">
          {links.sections.map((link) => item(link, 'py-2.5 text-sm'))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <span aria-hidden="true" className="text-sm font-medium text-muted">
            {controls.themeLabel}
          </span>
          <ThemeSelector showLabels />
        </div>
      </nav>
    </div>
  )
}
