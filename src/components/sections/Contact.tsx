import { Check, ClipboardList, Copy, Mail, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { sectionIds, site } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { Section } from '../layout/Section.tsx'
import { Button, ButtonLink } from '../ui/Button.tsx'

/** Sección de contacto: correo con botones de escribir y copiar, y el espacio del formulario guiado. */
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
    <Section id={sectionIds.contact} heading={t.contact}>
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

        {/* Aquí irá el formulario guiado paso a paso. */}
        <div
          data-todo="formulario-guiado"
          className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-line-strong bg-surface/40 p-8 text-center sm:p-10 lg:col-span-3"
        >
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-accent-soft text-accent-soft-ink">
            <ClipboardList aria-hidden="true" className="size-7" />
          </span>
          <span className="mt-5 rounded-full bg-accent-soft px-3 py-1 text-xs font-bold tracking-wide text-accent-soft-ink uppercase">
            {t.contact.form.badge}
          </span>
          <h3 className="mt-4 text-2xl font-bold text-ink">{t.contact.form.title}</h3>
          <p className="mt-3 max-w-md text-pretty text-muted">{t.contact.form.description}</p>
        </div>
      </div>
    </Section>
  )
}
