import { ArrowRight, Check, Copy, Mail, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Section } from '../../components/layout/Section.tsx'
import { BrandPanel } from '../../components/ui/BrandPanel.tsx'
import { Button, ButtonLink } from '../../components/ui/Button.tsx'
import { IconBadge } from '../../components/ui/IconBadge.tsx'
import { sectionIds, site } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { pageHref } from '../../lib/page-route.ts'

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
          <IconBadge icon={Mail} />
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

        <BrandPanel
          title={t.contact.quote.title}
          description={t.contact.quote.description}
          className="max-sm:p-8 lg:col-span-3"
        >
          <ButtonLink href={pageHref.quote} variant="light" size="lg" className="max-sm:grow">
            {t.contact.quote.cta}
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </BrandPanel>
      </div>
    </Section>
  )
}
