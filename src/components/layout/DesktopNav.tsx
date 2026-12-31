import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import type { NavLinks } from './useNavLinks.ts'

/** Menú de escritorio: "Inicio" y las otras páginas. */
export function DesktopNav({ links }: { links: NavLinks }) {
  const { a11y } = useContent()

  return (
    <nav aria-label={a11y.mainNav} className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {[links.home, ...links.pages].map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              aria-current={link.current}
              className={cn(
                'rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors',
                link.current ? 'bg-accent-soft text-accent-soft-ink' : 'text-ink-soft hover:text-accent',
              )}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
