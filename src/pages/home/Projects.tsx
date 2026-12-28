import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import { Section } from '../../components/layout/Section.tsx'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { GitHubIcon } from '../../components/ui/GitHubIcon.tsx'
import { NewTabHint } from '../../components/ui/NewTabHint.tsx'
import { Tag } from '../../components/ui/Tag.tsx'
import { sectionIds, site } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { demoHref } from '../../lib/demo-route.ts'

/** Degradados de las portadas: se asignan en orden y se repiten. */
const covers = [
  'from-violet-600 via-indigo-600 to-blue-600',
  'from-indigo-700 via-blue-600 to-sky-500',
  'from-purple-700 via-violet-600 to-indigo-500',
  'from-blue-700 via-indigo-600 to-violet-500',
]

export function Projects() {
  const t = useContent()
  const count = t.projects.items.length
  // En tres columnas, 4 o 7 proyectos dejarían una tarjeta sola abajo: con 4, mejor 2 × 2.
  const columns = count % 3 === 1 && count % 2 === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'

  return (
    <Section id={sectionIds.projects} heading={t.projects} tone="alt">
      <ul className={cn('grid gap-6 md:grid-cols-2', columns)}>
        {t.projects.items.map((project, index) => (
          <li
            key={project.title}
            className={cn(
              'relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface',
              // Solo las tarjetas con demo o enlace reaccionan al cursor, para no prometer un clic que no existe.
              (project.demo || project.url) &&
                'transition duration-300 hover:border-accent/40 hover:shadow-xl hover:shadow-violet-600/10 motion-safe:hover:-translate-y-1',
            )}
          >
            <div
              className={cn(
                'relative h-40 overflow-hidden bg-linear-to-br',
                covers[index % covers.length],
              )}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-grid-white [mask-image:linear-gradient(to_bottom,black,transparent)]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 -bottom-7 text-[8rem] leading-none font-extrabold text-white/15 select-none"
              >
                {project.title.charAt(0)}
              </span>
              {project.badge && (
                <span className="absolute top-4 left-4 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/25 backdrop-blur">
                  {project.badge}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold text-ink">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
              <ul aria-label={t.projects.techLabel} className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li key={tech}>
                    <Tag>{tech}</Tag>
                  </li>
                ))}
              </ul>
              {/* El ::after del enlace cubre toda la tarjeta: se puede pulsar en cualquier parte. */}
              {project.demo ? (
                <a
                  href={demoHref(project.demo)}
                  className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-semibold text-accent underline-offset-4 after:absolute after:inset-0 hover:underline"
                >
                  {t.projects.viewDemo}
                  <span className="sr-only"> {project.title}</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
              ) : project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-semibold text-accent underline-offset-4 after:absolute after:inset-0 hover:underline"
                >
                  {t.projects.viewProject}
                  <span className="sr-only"> {project.title}</span>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  <NewTabHint />
                </a>
              ) : (
                <p className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-muted">
                  <Lock aria-hidden="true" className="size-4 shrink-0" />
                  {t.projects.privateProject}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex justify-center">
        {/* El enlace a GitHub sale de src/content/site.ts. */}
        <ButtonLink
          href={site.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          size="lg"
        >
          <GitHubIcon className="size-5" />
          {t.projects.githubCta}
          <NewTabHint />
        </ButtonLink>
      </div>
    </Section>
  )
}
