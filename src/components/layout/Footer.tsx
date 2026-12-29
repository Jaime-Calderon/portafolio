import { ArrowUp, Mail } from 'lucide-react'
import { site } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { pageHref } from '../../lib/page-route.ts'
import { GitHubIcon } from '../ui/GitHubIcon.tsx'
import { NewTabHint } from '../ui/NewTabHint.tsx'

const textLink = 'rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-accent'

const iconLink =
  'inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-accent-soft-ink'

/** Se calcula una vez al cargar la página. */
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const t = useContent()

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-center text-sm text-muted sm:text-left">{t.footer.copyright(CURRENT_YEAR)}</p>
        <div className="flex flex-wrap items-center justify-center gap-1">
          <a href={pageHref.faq} className={textLink}>
            {t.faq.title}
          </a>
          <a href={pageHref.privacy} className={textLink}>
            {t.privacy.open}
          </a>
          <a href={site.githubUrl} target="_blank" rel="noopener noreferrer" className={iconLink}>
            <GitHubIcon className="size-5" />
            <span className="sr-only">{t.footer.githubLabel}</span>
            <NewTabHint />
          </a>
          <a href={`mailto:${site.email}`} className={iconLink}>
            <Mail aria-hidden="true" className="size-5" />
            <span className="sr-only">{t.footer.emailLabel}</span>
          </a>
          <a
            href={pageHref.home}
            className="ml-2 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-accent"
          >
            {t.footer.backToTop}
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
