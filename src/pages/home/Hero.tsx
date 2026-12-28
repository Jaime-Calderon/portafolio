import { ArrowRight, Download, MapPin } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { sectionIds, site } from '../../content/index.ts'
import { useFileAvailability } from '../../hooks/useFileAvailability.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { HeroVisual } from './HeroVisual.tsx'

const TITLE_ID = `${sectionIds.home}-titulo`

export function Hero() {
  const t = useContent()
  // Si el PDF llegara a faltar (p. ej., al renombrarlo), el botón muestra un aviso
  // en lugar de descargar un archivo roto.
  const cv = useFileAvailability(site.cvUrl, 'pdf')
  const [showCvNotice, setShowCvNotice] = useState(false)

  const handleCvClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (cv !== 'missing') return
    event.preventDefault()
    setShowCvNotice(true)
  }

  return (
    <section
      id={sectionIds.home}
      aria-labelledby={TITLE_ID}
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <HeroBackground />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_26rem]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-sm font-medium text-ink-soft backdrop-blur motion-safe:animate-fade-up">
            <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
            {t.hero.greeting}
          </p>

          <h1
            id={TITLE_ID}
            className="mt-6 pb-1 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl motion-safe:animate-fade-up motion-safe:[animation-delay:80ms]"
          >
            <span className="text-brand">{site.name}</span>
          </h1>

          <p className="mt-5 max-w-xl text-xl leading-relaxed text-pretty text-ink-soft sm:text-2xl motion-safe:animate-fade-up motion-safe:[animation-delay:160ms]">
            {t.hero.tagline}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]">
            <ButtonLink href={`#${sectionIds.projects}`} size="lg">
              {t.hero.ctaProjects}
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink href={`#${sectionIds.services}`} size="lg" variant="secondary">
              {t.hero.ctaServices}
            </ButtonLink>
            <ButtonLink
              href={site.cvUrl}
              download
              onClick={handleCvClick}
              size="lg"
              variant="ghost"
            >
              <Download aria-hidden="true" className="size-4" />
              {t.hero.ctaCv}
            </ButtonLink>
          </div>

          {/* Siempre presente (vacío) para que los lectores de pantalla anuncien el aviso. */}
          <output className="block text-sm text-muted">
            {showCvNotice && <span className="mt-4 block">{t.hero.cvUnavailable}</span>}
          </output>

          <p className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-muted motion-safe:animate-fade-up motion-safe:[animation-delay:320ms]">
            <MapPin aria-hidden="true" className="size-4 text-accent" />
            {t.about.location}
          </p>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}

/** Brillos violeta y azul con una cuadrícula tenue detrás de la portada. */
function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-56 left-1/2 size-[44rem] -translate-x-[85%] rounded-full bg-[radial-gradient(closest-side,var(--glow-1),transparent)]" />
      <div className="absolute -top-40 left-1/2 size-[40rem] -translate-x-[5%] rounded-full bg-[radial-gradient(closest-side,var(--glow-2),transparent)]" />
    </div>
  )
}
