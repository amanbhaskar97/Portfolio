import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { useProjects } from '@/api/queries'
import { Button } from '@/components/ui/button'
import { Page } from '../PageHeader'
import { MissingView } from './MissingView'

export function ProjectView() {
  const { slug } = useParams()
  const projects = useProjects()
  const index = projects.findIndex((candidate) => candidate.slug === slug)
  const project = projects[index]
  if (!project) return <MissingView />
  const next = projects[(index + 1) % projects.length]

  return (
    <Page>
      <Link to="/projects" className="mb-8 inline-flex items-center gap-2 py-1 text-sm font-medium text-muted-foreground hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" />
        All work
      </Link>

      <article>
        <header className="studio-rise grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <h1 className="studio-display text-[clamp(2.8rem,11vw,4.5rem)] lg:text-[clamp(4rem,6.4vw,7.5rem)]">{project.title}</h1>
            <p className="mt-5 text-[clamp(1.35rem,2.4vw,1.9rem)] leading-snug font-medium tracking-[-0.02em]">
              <span className="studio-mark">{project.tagline}</span>
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div className="studio-card p-4">
              <dt className="text-muted-foreground">Role</dt>
              <dd className="mt-1 font-semibold">{project.role}</dd>
            </div>
            <div className="studio-card p-4">
              <dt className="text-muted-foreground">Year</dt>
              <dd className="mt-1 font-semibold">{project.year}</dd>
            </div>
            <div className="studio-card col-span-2 p-4">
              <dt className="text-muted-foreground">Built with</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.stack.map((name) => (
                  <span key={name} className="studio-pill bg-muted">
                    {name}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </header>

        <p className="mt-14 max-w-[58ch] text-[clamp(1.2rem,1.8vw,1.5rem)] leading-relaxed">{project.summary}</p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <section className="studio-card p-7 sm:p-8">
            <h2 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">The problem</h2>
            <p className="mt-3 text-lg leading-relaxed">{project.problem}</p>
          </section>
          <section className="rounded-[1.5rem] bg-forest p-7 text-white sm:p-8">
            <h2 className="text-sm font-semibold tracking-wide text-lime uppercase">What changed</h2>
            <p className="mt-3 text-lg leading-relaxed">{project.outcome}</p>
          </section>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <section>
            <h2 className="studio-title text-3xl">What I did</h2>
            <ol className="mt-6 space-y-5">
              {project.approach.map((step, stepIndex) => (
                <li key={step} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-xs font-bold text-forest" aria-hidden="true">
                    {stepIndex + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>
          <figure className="min-w-0">
            <pre className="studio-code" tabIndex={0} aria-label={`Code sample from ${project.snippet.filename}`}>
              {project.snippet.code}
            </pre>
            <figcaption className="mt-3 text-sm text-muted-foreground">From {project.snippet.filename}</figcaption>
          </figure>
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-12 flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button asChild size="lg" className="h-12 rounded-full px-7 text-base">
                <a href={project.liveUrl}>
                  Open the live demo
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            )}
            {project.repoUrl && (
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-white px-7 text-base">
                <a href={project.repoUrl}>
                  Read the source code
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>
        )}
      </article>

      {next && next.slug !== project.slug && (
        <Link
          to={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 border-t pt-8"
        >
          <span>
            <span className="block text-sm text-muted-foreground">Next project</span>
            <span className="studio-title mt-1 block text-[clamp(2rem,5vw,3.5rem)] group-hover:text-leaf">{next.title}</span>
          </span>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-lime text-forest transition-transform group-hover:translate-x-1" aria-hidden="true">
            <ArrowRight className="size-6" />
          </span>
        </Link>
      )}
    </Page>
  )
}
