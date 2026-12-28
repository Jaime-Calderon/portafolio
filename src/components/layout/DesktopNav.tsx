import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import type { NavLink, NavLinks } from './useNavLinks.ts'

const PANEL_ID = 'menu-inicio'

const itemClass = (isCurrent: boolean) =>
  cn(
    'rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors',
    isCurrent ? 'bg-accent-soft text-accent-soft-ink' : 'text-ink-soft hover:text-accent',
  )

/** Menú de escritorio: "Inicio", que despliega las secciones de la principal, y las otras páginas. */
export function DesktopNav({ links }: { links: NavLinks }) {
  const { a11y, nav } = useContent()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  // El principio de la página no es una sección: "Inicio" ya queda marcado.
  const items: NavLink[] = [{ ...links.home, label: nav.top, current: undefined }, ...links.sections]

  return (
    <nav aria-label={a11y.mainNav} className="hidden lg:block">
      <ul className="flex items-center gap-1">
        <li className="group">
          <button
            ref={buttonRef}
            type="button"
            popoverTarget={PANEL_ID}
            aria-current={links.home.current}
            className={cn('inline-flex items-center gap-1', itemClass(links.home.current !== undefined))}
          >
            {links.home.label}
            <ChevronDown
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-has-[:popover-open]:rotate-180"
            />
          </button>
          {/*
           * popover: el navegador lo pone encima de todo (la barra recorta lo que se sale) y lo cierra
           * con Escape o al hacer clic fuera. Solo falta alinearlo con su botón.
           */}
          <div
            ref={panelRef}
            id={PANEL_ID}
            popover="auto"
            onBeforeToggle={() => {
              const left = buttonRef.current?.getBoundingClientRect().left ?? 0
              panelRef.current?.style.setProperty('left', `${left}px`)
            }}
            className="fixed inset-auto top-14 m-0 w-52 rounded-2xl border border-line bg-surface p-2 text-ink shadow-xl shadow-indigo-950/10 not-supports-[selector(:popover-open)]:hidden"
          >
            <ul className="grid gap-0.5">
              {items.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={link.current}
                    onClick={() => panelRef.current?.hidePopover()}
                    className={cn('block rounded-xl', itemClass(link.current !== undefined))}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </li>
        {links.pages.map((link) => (
          <li key={link.href}>
            <a href={link.href} aria-current={link.current} className={itemClass(link.current !== undefined)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
