import { Link } from 'react-router'
import { useProjects, useSkills } from '@/api/queries'
import { Logo } from '@/components/Logo'
import { Page, PageHeader } from '../PageHeader'

export function SkillsView() {
  const skills = useSkills()
  const projects = useProjects()

  return (
    <Page>
      <PageHeader eyebrow="Skills" title="Tools I reach for">
        <p>Each one links to the projects where I used it.</p>
      </PageHeader>

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {skills.map(({ group, items }) => (
          <section key={group} className="studio-card p-7 sm:p-8">
            <h2 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">{group}</h2>
            <ul className="mt-5 divide-y">
              {items.map(({ name, logo, note }) => {
                const usedIn = projects.filter(({ stack }) => stack.includes(name))
                return (
                  <li key={name} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted">
                      <Logo name={logo} className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-lg font-semibold tracking-[-0.01em]">{name}</p>
                      <p className="text-[0.9375rem] leading-snug text-muted-foreground">{note}</p>
                      {usedIn.length > 0 && (
                        <p className="mt-2 flex flex-wrap gap-1.5">
                          <span className="sr-only">Used in:</span>
                          {usedIn.map(({ slug, title }) => (
                            <Link key={slug} to={`/projects/${slug}`} className="studio-pill bg-lime-soft text-forest hover:bg-lime">
                              {title}
                            </Link>
                          ))}
                        </p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  )
}
