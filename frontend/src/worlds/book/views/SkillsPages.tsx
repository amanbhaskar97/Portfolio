import { useProjects, useSkills } from '@/api/queries'
import type { SkillGroup } from '@/api/schemas'
import { BookLink } from '../BookLink'
import { Spread } from '../Spread'
import { useBook } from '../useBook'

export function SkillsPages() {
  const skills = useSkills()
  const half = Math.ceil(skills.length / 2)

  return (
    <Spread
      left={
        <>
          <h1 className="book-title text-[clamp(2rem,12vw,3rem)] lg:text-6xl">Skills</h1>
          <p className="mt-4 mb-8 max-w-[50ch]">
            Set out like an index. Page numbers lead to the projects where I used each one.
          </p>
          <SkillIndex groups={skills.slice(0, half)} />
        </>
      }
      right={<SkillIndex groups={skills.slice(half)} />}
    />
  )
}

function SkillIndex({ groups }: { groups: SkillGroup[] }) {
  const projects = useProjects()
  const { pageOf } = useBook()

  return (
    <div className="space-y-8">
      {groups.map(({ group, items }) => (
        <section key={group}>
          <h2 className="mb-2 border-b pb-1">{group}</h2>
          <ul className="space-y-2.5">
            {items.map(({ name, note }) => (
              <li key={name}>
                <strong className="text-lg font-semibold">{name}</strong>
                {projects
                  .filter(({ stack }) => stack.includes(name))
                  .map(({ slug, title }) => (
                    <span key={slug}>
                      ,{' '}
                      <BookLink
                        to={`/projects/${slug}`}
                        className="ink-link"
                        aria-label={`page ${pageOf(`/projects/${slug}`)}, ${title}`}
                      >
                        {pageOf(`/projects/${slug}`)}
                      </BookLink>
                    </span>
                  ))}
                <span className="block pl-6 text-[0.9375rem] leading-snug text-muted-foreground">{note}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
