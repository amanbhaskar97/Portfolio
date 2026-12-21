import { ArrowRight, Check, FolderGit2 } from 'lucide-react'
import { Link } from 'react-router'
import { useProfile, useProjects } from '@/api/queries'
import { Button } from '@/components/ui/button'
import { Wordmark } from '../Wordmark'

export function HomeView() {
  const profile = useProfile()
  const projects = useProjects()
  const latest = projects[0]

  return (
    <>
      <div className="grid gap-x-16 gap-y-10 px-5 pt-12 sm:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:px-14 lg:pt-20">
        <div className="studio-rise">
          <p className="studio-pill mb-6 max-w-full bg-lime-soft text-forest">
            <span className="size-2 rounded-full bg-leaf" aria-hidden="true" />
            {profile.availability}
          </p>
          <h1 className="studio-display text-[clamp(2.6rem,5.6vw,5.4rem)]">{profile.headline}</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            {profile.name}, {profile.role.toLowerCase()} in {profile.location}
          </p>
        </div>

        <div className="studio-rise space-y-7 [animation-delay:120ms] lg:pt-24">
          <p className="max-w-[46ch] text-lg leading-relaxed">{profile.bio[0]}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-7 text-base">
              <Link to="/projects">See my work</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-white px-7 text-base">
              <Link to="/about">How I work</Link>
            </Button>
          </div>

          {latest && (
            <Link to={`/projects/${latest.slug}`} className="studio-float group block p-5 transition-transform hover:-translate-y-0.5">
              <span className="flex items-center justify-between text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <FolderGit2 className="size-4 text-leaf" aria-hidden="true" />
                  Latest project
                </span>
                <span>{latest.year}</span>
              </span>
              <span className="mt-3 block text-xl leading-snug font-semibold tracking-[-0.02em]">
                {latest.title}: <span className="studio-mark">{latest.tagline.toLowerCase()}</span>
              </span>
              <span className="mt-2 block text-[0.9375rem] leading-relaxed text-muted-foreground">{latest.summary}</span>
              <span className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="studio-pill bg-lime text-forest">
                  <Check className="size-3.5" aria-hidden="true" />
                  {latest.role}
                </span>
                <span className="flex items-center gap-1 text-sm font-medium text-leaf">
                  Read the case study
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </span>
            </Link>
          )}
        </div>

        <nav aria-label="Selected work" className="grid gap-3 pt-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
          {projects.map(({ slug, title, tagline, year }) => (
            <Link key={slug} to={`/projects/${slug}`} className="studio-card group flex items-start justify-between gap-4 p-5 hover:border-leaf">
              <span>
                <span className="block text-lg font-semibold tracking-[-0.02em]">{title}</span>
                <span className="block text-[0.9375rem] text-muted-foreground">{tagline}</span>
              </span>
              <span className="text-sm text-muted-foreground">{year}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-12">
        <Wordmark name={profile.name} caption={profile.location} />
      </div>
    </>
  )
}
