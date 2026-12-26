import { useContent } from '../../i18n/useLanguage.ts'

/** Aviso solo para lectores de pantalla en enlaces que abren otra pestaña. */
export function NewTabHint() {
  const t = useContent()
  return <span className="sr-only"> {t.a11y.opensInNewTab}</span>
}
