import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { useProjects } from '@/api/queries'
import { Logo } from '@/components/Logo'
import { Page, PageHeader } from '../PageHeader'

export function WorkView() {
  const projects = useProjects()

  return (
    <Page>
      <PageHeader eyebrow={`${projects.length} projects`} title="Selected work">
        <p>Case studies: the problem, what I built, and what changed for the people using it.</p>
      </PageHeader>

      <ul className="mt-14 grid gap-5 md:grid-cols-2">
        {projects.map(({ slug, title, tagline, year, summary, stack, logo }, index) => (
          <li key={slug}>
            <Link
              to={`/projects/${slug}`}
              className={`group flex h-full flex-col rounded-[1.75rem] p-7 transition-transform hover:-translate-y-1 sm:p-8 ${
                index === 0 ? 'bg-forest text-white' : 'studio-card hover:border-leaf'
              }`}
            >
              <span className="flex items-center justify-between gap-4">
                <span className={`grid size-11 place-items-center rounded-full ${index === 0 ? 'bg-white' : 'bg-muted'}`}>
                  <Logo name={logo} className="size-5" />
                </span>
                <span className={`text-sm ${index === 0 ? 'text-[#b9d2c4]' : 'text-muted-foreground'}`}>{year}</span>
              </span>
              <span className="studio-title mt-8 block text-[clamp(2rem,4vw,2.75rem)]">{title}</span>
              <span className={`mt-2 block text-lg font-medium ${index === 0 ? 'text-lime' : 'text-leaf'}`}>{tagline}</span>
              <span className={`mt-4 block flex-1 leading-relaxed ${index === 0 ? 'text-[#d6e6dd]' : 'text-muted-foreground'}`}>{summary}</span>
              <span className="mt-6 flex items-end justify-between gap-4">
                <span className="flex flex-wrap gap-1.5">
                  {stack.map((name) => (
                    <span key={name} className={`studio-pill ${index === 0 ? 'bg-white/10' : 'bg-muted'}`}>
                      {name}
                    </span>
                  ))}
                </span>
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-full transition-transform group-hover:rotate-45 ${
                    index === 0 ? 'bg-lime text-forest' : 'bg-forest text-white'
                  }`}
                  aria-hidden="true"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  )
}
