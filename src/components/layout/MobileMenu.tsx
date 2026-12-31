import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { ThemeSelector } from '../controls/ThemeSelector.tsx'
import { ButtonLink } from '../ui/Button.tsx'
import type { NavLinks } from './useNavLinks.ts'

/** Menú desplegable del celular: las páginas, "Cotizar" y el tema. */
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
  const { a11y, controls } = useContent()

  return (
    // En pantallas bajitas el menú se desliza, para que nada quede fuera.
    <div
      id={id}
      hidden={!isOpen}
      className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line lg:hidden"
    >
      <nav aria-label={a11y.mainNav} className="mx-auto max-w-6xl px-5 pt-3 pb-6 sm:px-8">
        <ul className="grid gap-1">
          {[links.home, ...links.pages].map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onNavigate}
                aria-current={link.current}
                className={cn(
                  'block rounded-xl px-4 py-3 text-base font-medium transition-colors',
                  link.current ? 'bg-accent-soft text-accent-soft-ink' : 'text-ink-soft hover:bg-surface hover:text-accent',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <ButtonLink
          href={links.quote.href}
          aria-current={links.quote.current}
          onClick={onNavigate}
          className="mt-3 w-full aria-[current=page]:ring-2 aria-[current=page]:ring-accent/60"
        >
          {links.quote.label}
        </ButtonLink>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <span aria-hidden="true" className="text-sm font-medium text-muted">
            {controls.themeLabel}
          </span>
          <ThemeSelector showLabels />
        </div>
      </nav>
    </div>
  )
}
