import { Award, BadgeCheck, Briefcase, GraduationCap, Wrench } from 'lucide-react'
import { pageContainer } from '../../components/layout/page-styles.ts'
import { PageHeader } from '../../components/layout/PageHeader.tsx'
import { PageView } from '../../components/layout/PageView.tsx'
import { Card } from '../../components/ui/Card.tsx'
import { Tag } from '../../components/ui/Tag.tsx'
import { pageTitleIds } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { usePage } from '../../lib/page-route.ts'

/** Página "Perfil", como un CV de programador: primero la experiencia. */
export function ProfilePage() {
  const isOpen = usePage() === 'profile'
  const t = useContent().profile
  const { education, experience, skills, certifications } = t

  return (
    <PageView isOpen={isOpen} titleId={pageTitleIds.profile}>
      <div className={cn(pageContainer, 'pt-8 pb-16 lg:pt-12')}>
        <PageHeader
          id={pageTitleIds.profile}
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card icon={Briefcase} title={experience.title}>
            <ol className="space-y-7 border-l border-line pl-6">
              {experience.items.map((item, index) => (
                <li key={`${item.role}-${index}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[1.875rem] size-3 rounded-full bg-brand ring-4 ring-surface"
                  />
                  <h4 className="font-semibold text-ink">{item.role}</h4>
                  <p className="mt-0.5 text-sm font-medium text-accent">{item.period}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </li>
              ))}
            </ol>
          </Card>

          <div className="grid content-start gap-6">
            <Card icon={GraduationCap} title={education.title}>
              <ul className="space-y-5">
                {education.items.map((item) => (
                  <li key={item.degree}>
                    <h4 className="text-lg font-semibold text-ink">{item.degree}</h4>
                    {item.institution && <p className="text-sm text-muted">{item.institution}</p>}
                    <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-soft-ink">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                      {item.status}
                    </span>
                    {item.description && (
                      <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </Card>

            <Card icon={Award} title={certifications.title}>
              <ul className="space-y-4">
                {certifications.items.map((certification, index) => (
                  <li key={`${certification.title}-${index}`} className="flex gap-3">
                    <BadgeCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                    <div>
                      <h4 className="font-semibold text-ink">{certification.title}</h4>
                      <p className="text-sm text-muted">{certification.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card icon={Wrench} title={skills.title} className="lg:col-span-2">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {skills.groups.map((group) => (
                <div key={group.category}>
                  <h4 className="text-xs font-bold tracking-[0.15em] text-ink-soft uppercase">
                    {group.category}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <Tag>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageView>
  )
}
