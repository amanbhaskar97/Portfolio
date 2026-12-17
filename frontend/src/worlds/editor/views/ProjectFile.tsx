import { useParams } from 'react-router'
import { useProjects } from '@/api/queries'
import { Button } from '@/components/ui/button'
import { PreviewHeading, PreviewTitle, SplitView } from '../SplitView'
import { MissingFile } from './MissingFile'

export function ProjectFile() {
  const { slug } = useParams()
  const project = useProjects().find((candidate) => candidate.slug === slug)
  if (!project) return <MissingFile />

  return (
    <SplitView code={project.snippet.code} label={`Code sample from ${project.snippet.filename}`}>
      <PreviewTitle>{project.title}</PreviewTitle>
      <p className="mt-2 text-xl text-[#e4e4e4]">{project.tagline}</p>
      <p className="mt-2 text-muted-foreground">
        {project.role}, {project.year}
      </p>
      <p className="mt-6 text-base">{project.summary}</p>
      <PreviewHeading>The problem</PreviewHeading>
      <p>{project.problem}</p>
      <PreviewHeading>What I did</PreviewHeading>
      <ul className="list-disc space-y-2 pl-5">
        {project.approach.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
      <PreviewHeading>What changed</PreviewHeading>
      <p>{project.outcome}</p>
      <p className="mt-6 text-muted-foreground">Built with {project.stack.join(', ')}.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {project.liveUrl && (
          <Button asChild>
            <a href={project.liveUrl}>Open the live demo</a>
          </Button>
        )}
        {project.repoUrl && (
          <Button asChild variant="secondary">
            <a href={project.repoUrl}>Read the source code</a>
          </Button>
        )}
      </div>
    </SplitView>
  )
}
