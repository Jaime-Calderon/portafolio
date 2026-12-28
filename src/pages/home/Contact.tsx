import { ArrowRight, Check, Copy, Mail, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Section } from '../../components/layout/Section.tsx'
import { Button, ButtonLink } from '../../components/ui/Button.tsx'
import { sectionIds, site } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { quoteHref } from '../../lib/quote-route.ts'

/** Sección de contacto: correo con botones de escribir y copiar, y la invitación a cotizar. */
export function Contact() {
  const t = useContent()
  const [copied, setCopied] = useState(false)
  const mailto = `mailto:${site.email}`

  // Regresa el botón a "Copiar" después de unos segundos.
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2500)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
    } catch {
      // Sin acceso al portapapeles: el botón "Escribir correo" sigue disponible.
    }
  }

  return (
    <Section id={sectionIds.contact} heading={t.contact} tone="alt">
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-10 lg:col-span-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,var(--glow-1),transparent)]"
          />
          <span className="relative inline-flex size-12 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-violet-600/30">
            <Mail aria-hidden="true" className="size-6" />
          </span>
          <h3 className="relative mt-6 text-sm font-semibold text-muted">{t.contact.emailLabel}</h3>
          {/* El correo se cambia en src/content/site.ts. */}
          <a
            href={mailto}
            className="relative mt-1 block text-xl font-bold break-all text-ink transition-colors hover:text-accent sm:text-2xl"
          >
            {site.email}
          </a>

          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={mailto}>
              <Send aria-hidden="true" className="size-4" />
              {t.contact.emailCta}
            </ButtonLink>
            <Button variant="secondary" onClick={copyEmail}>
              {copied ? (
                <Check aria-hidden="true" className="size-4" />
              ) : (
                <Copy aria-hidden="true" className="size-4" />
              )}
              {copied ? t.contact.copied : t.contact.copyCta}
            </Button>
          </div>
          <output className="sr-only">{copied ? t.contact.copied : ''}</output>
        </div>

        <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl bg-brand p-8 text-white shadow-xl shadow-violet-600/20 sm:p-10 lg:col-span-3">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-grid-white [mask-image:linear-gradient(to_bottom,black,transparent)]"
          />
          <h3 className="relative text-2xl font-bold tracking-tight text-balance sm:text-3xl">{t.contact.quote.title}</h3>
          <p className="relative mt-3 max-w-xl leading-relaxed text-pretty text-white/90">
            {t.contact.quote.description}
          </p>
          <a
            href={quoteHref}
            className="relative mt-8 inline-flex h-12 items-center justify-center gap-2 self-start rounded-full bg-white px-6 font-semibold text-violet-800 shadow-lg shadow-indigo-950/20 transition hover:bg-violet-50 focus-visible:outline-white max-sm:self-stretch"
          >
            {t.contact.quote.cta}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </Section>
  )
}
