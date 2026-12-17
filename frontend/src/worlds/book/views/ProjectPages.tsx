import { useParams } from 'react-router'
import { useProjects } from '@/api/queries'
import { Spread } from '../Spread'
import { MissingPages } from './MissingPages'

export function ProjectPages() {
  const { slug } = useParams()
  const project = useProjects().find((candidate) => candidate.slug === slug)
  if (!project) return <MissingPages />

  return (
    <Spread
      left={
        <article className="max-w-[60ch]">
          <h1 className="book-title text-[clamp(2rem,12vw,3rem)] lg:text-[4.25rem]">{project.title}</h1>
          <p className="mt-3 text-2xl leading-snug italic">{project.tagline}</p>
          <p className="mt-3 text-muted-foreground">
            {project.role}, {project.year}
          </p>
          <p className="mt-7 text-lg">{project.summary}</p>
          <h2 className="mt-7 mb-2">The problem</h2>
          <p>{project.problem}</p>
          <h2 className="mt-7 mb-2">What changed</h2>
          <p>{project.outcome}</p>
        </article>
      }
      right={
        <>
          <h2 className="mb-3">What I did</h2>
          <ul className="max-w-[60ch] list-disc space-y-2.5 pl-5 marker:text-ribbon">
            {project.approach.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          <figure className="mt-7">
            <pre className="listing" tabIndex={0} aria-label={`Code sample from ${project.snippet.filename}`}>
              {project.snippet.code}
            </pre>
            <figcaption className="mt-2 text-sm text-muted-foreground italic">From {project.snippet.filename}</figcaption>
          </figure>
          <p className="mt-5">Built with {project.stack.join(', ')}.</p>
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {project.liveUrl && (
              <a className="ink-link" href={project.liveUrl}>
                Open the live demo
              </a>
            )}
            {project.repoUrl && (
              <a className="ink-link" href={project.repoUrl}>
                Read the source code
              </a>
            )}
          </p>
        </>
      }
    />
  )
}
