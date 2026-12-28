import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'
import type { ThemePreference } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { useTheme } from '../../theme/useTheme.ts'

const options: readonly { value: ThemePreference; Icon: LucideIcon }[] = [
  { value: 'light', Icon: Sun },
  { value: 'dark', Icon: Moon },
  { value: 'system', Icon: Monitor },
]

interface ThemeSelectorProps {
  /** Muestra el nombre de cada opción junto al ícono (se usa en el menú móvil). */
  showLabels?: boolean
}

/** Botones de tema claro, oscuro y automático; `showLabels` agrega el nombre junto al ícono. */
export function ThemeSelector({ showLabels = false }: ThemeSelectorProps) {
  const { theme, setTheme } = useTheme()
  const t = useContent()

  return (
    <fieldset className="inline-flex rounded-full border border-line bg-surface/70 p-0.5 backdrop-blur">
      <legend className="sr-only">{t.controls.themeLabel}</legend>
      {options.map(({ value, Icon }) => {
        const selected = theme === value
        const label = t.controls.themeOptions[value]
        return (
          <button
            key={value}
            type="button"
            aria-pressed={selected}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              'inline-flex h-8 items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-colors',
              showLabels ? 'px-3' : 'w-8',
              selected ? 'bg-accent-soft text-accent-soft-ink' : 'text-muted hover:text-ink',
            )}
          >
            <Icon aria-hidden="true" className="size-4" />
            <span className={showLabels ? undefined : 'sr-only'}>{label}</span>
          </button>
        )
      })}
    </fieldset>
  )
}
