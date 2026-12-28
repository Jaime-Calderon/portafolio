import { languageOptions } from '../../content/index.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'

/** Botones ES / EN del menú. El idioma elegido se guarda en el navegador. */
export function LanguageToggle() {
  const { language, setLanguage, content } = useLanguage()

  return (
    <fieldset className="inline-flex rounded-full border border-line bg-surface/70 p-0.5 backdrop-blur">
      <legend className="sr-only">{content.controls.languageLabel}</legend>
      {languageOptions.map((option) => {
        const selected = option.code === language
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            aria-pressed={selected}
            aria-label={option.name}
            title={option.name}
            onClick={() => setLanguage(option.code)}
            className={cn(
              'inline-flex h-8 min-w-9 items-center justify-center rounded-full px-2.5 text-xs font-bold tracking-wide transition-colors',
              selected ? 'bg-brand text-white shadow-sm' : 'text-muted hover:text-ink',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </fieldset>
  )
}
