import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '../../components/ui/Button.tsx'
import type { PageTeaserText } from '../../content/index.ts'
import { pageHref } from '../../lib/page-route.ts'

/** Resumen corto de otra página ("Qué incluye", preguntas frecuentes) con el botón que lleva a ella. */
export function PageTeaser({ page, text }: { page: 'included' | 'faq'; text: PageTeaserText }) {
  // No es el ancla de la página: con el mismo id, el navegador movería la principal al abrirla.
  const titleId = `resumen-${page}`
  return (
    <section aria-labelledby={titleId} className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative flex flex-col gap-8 overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,var(--glow-1),transparent)]"
          />
          <div className="relative max-w-2xl">
            <p className="text-sm font-bold tracking-[0.2em] text-accent uppercase">{text.eyebrow}</p>
            <h2 id={titleId} className="mt-3 text-2xl font-extrabold tracking-tight text-balance text-ink sm:text-3xl">
              {text.title}
            </h2>
            <p className="mt-3 leading-relaxed text-pretty text-muted">{text.description}</p>
          </div>
          <ButtonLink href={pageHref[page]} variant="secondary" size="lg" className="relative shrink-0 sm:self-start lg:self-center">
            {text.cta}
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
