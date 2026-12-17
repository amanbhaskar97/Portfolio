import { useProfile, useProjects } from '@/api/queries'
import { Button } from '@/components/ui/button'
import { BookLink } from '../BookLink'
import { Spread } from '../Spread'
import { useBook } from '../useBook'

export function ContentsPages() {
  const profile = useProfile()
  const projects = useProjects()
  const { spreads } = useBook()
  const taglines = new Map(projects.map(({ slug, tagline }) => [`/projects/${slug}`, tagline]))

  return (
    <Spread
      left={
        <div className="flex flex-1 flex-col justify-between gap-10">
          <div>
            <h1 className="book-title text-[clamp(3rem,9.5vw,9rem)] max-lg:text-[clamp(3rem,17vw,6rem)]">{profile.name}</h1>
            <p className="mt-4 text-xl">
              {profile.role} in {profile.location}
            </p>
          </div>
          <p className="max-w-[26ch] text-[clamp(1.5rem,2.3vw,2rem)] leading-snug text-balance">{profile.headline}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <BookLink to="/projects">See my work</BookLink>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-cloth bg-transparent">
                <BookLink to="/contact">Write to me</BookLink>
              </Button>
            </div>
            <p className="stamp max-w-56 text-sm">{profile.availability}</p>
          </div>
        </div>
      }
      right={
        <div className="flex flex-1 flex-col justify-between gap-8">
          <nav aria-label="Contents">
            <h2 className="mb-5 text-3xl">Contents</h2>
            <ol className="space-y-2.5">
              {spreads.slice(1).map(({ path, title, page }) => {
                const tagline = taglines.get(path)
                return (
                  <li key={path} className={tagline ? 'pl-6' : 'text-lg font-semibold'}>
                    <BookLink to={path} className="group block">
                      <span className="flex items-baseline gap-2">
                        <span className="group-hover:underline">{title}</span>
                        <span className="leader" aria-hidden="true" />
                        <span>
                          <span className="sr-only">page </span>
                          {page}
                        </span>
                      </span>
                      {tagline && <span className="block text-[0.9375rem] text-muted-foreground italic">{tagline}</span>}
                    </BookLink>
                  </li>
                )
              })}
            </ol>
          </nav>
          {profile.sample && (
            <p className="text-sm text-muted-foreground">
              This is a sample edition. The developer and projects in it are fictional.
            </p>
          )}
        </div>
      }
    />
  )
}
