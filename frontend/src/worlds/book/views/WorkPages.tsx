import { useProjects } from '@/api/queries'
import type { Project } from '@/api/schemas'
import { BookLink } from '../BookLink'
import { Spread } from '../Spread'
import { useBook } from '../useBook'

export function WorkPages() {
  const projects = useProjects()
  const half = Math.ceil(projects.length / 2)

  return (
    <Spread
      left={
        <>
          <h1 className="book-title mb-8 text-[clamp(2rem,12vw,3rem)] lg:text-6xl">Work</h1>
          <Entries projects={projects.slice(0, half)} />
        </>
      }
      right={
        <div className="lg:pt-[5.75rem]">
          <Entries projects={projects.slice(half)} />
        </div>
      }
    />
  )
}

function Entries({ projects }: { projects: Project[] }) {
  const { pageOf } = useBook()
  return (
    <ul className="space-y-9">
      {projects.map(({ slug, title, year, summary, stack }) => (
        <li key={slug} className="max-w-[58ch]">
          <BookLink to={`/projects/${slug}`} className="group block">
            <h2 className="flex items-baseline gap-2 text-[1.75rem]">
              <span className="group-hover:underline">{title}</span>
              <span className="leader" aria-hidden="true" />
              <span className="text-lg font-normal">
                <span className="sr-only">page </span>
                {pageOf(`/projects/${slug}`)}
              </span>
            </h2>
          </BookLink>
          <p className="mt-2">{summary}</p>
          <p className="mt-2 text-[0.9375rem] text-muted-foreground italic">
            {year}. Built with {stack.join(', ')}.
          </p>
        </li>
      ))}
    </ul>
  )
}
