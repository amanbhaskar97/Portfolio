import { Link } from 'react-router'
import { useProfile, useProjects, useSkills } from '@/api/queries'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'

export function ReadmeFile() {
  const profile = useProfile()
  const projects = useProjects()
  const logos = useSkills().flatMap(({ items }) => items)

  return (
    <div className="overflow-x-hidden overflow-y-auto">
      <div className="relative isolate flex min-h-[70%] items-center overflow-hidden">
        {/* A wall of the tools I use, tilted, fading out behind the text */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 -right-24 -z-10 grid w-[46rem] -translate-y-1/2 rotate-[-12deg] grid-cols-5 gap-5 max-lg:hidden [mask-image:linear-gradient(to_right,transparent_8%,black_38%)]"
        >
          {[...logos.slice(-3), ...logos, ...logos].slice(0, 25).map(({ logo }, index) => (
            <div key={index} className="grid aspect-square place-items-center rounded-2xl border border-[#333] bg-[#252526]">
              <Logo name={logo} className="size-16" />
            </div>
          ))}
        </div>
        <div className="max-w-[38rem] px-5 py-12 sm:px-12">
          <h1 className="text-[clamp(3.5rem,7vw,6rem)] leading-none font-semibold tracking-tighter text-white">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg text-[#9cdcfe]">
            {profile.role} in {profile.location}
          </p>
          <p className="mt-6 max-w-[30ch] text-2xl leading-snug text-balance text-[#e4e4e4]">{profile.headline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/projects">See my work</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Write to me</Link>
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-5 lg:hidden" aria-hidden="true">
            {logos.map(({ logo }) => (
              <Logo key={logo} name={logo} className="size-8" />
            ))}
          </div>
        </div>
      </div>
      <section className="border-t px-5 py-8 sm:px-12">
        <h2 className="mb-3 text-xl font-semibold text-white">Selected work</h2>
        <ul className="grid gap-x-10 lg:grid-cols-2">
          {projects.map(({ slug, title, tagline, logo }) => (
            <li key={slug} className="border-b">
              <Link to={`/projects/${slug}`} className="group flex items-center gap-4 py-4">
                <Logo name={logo} className="size-7" />
                <span>
                  <span className="block font-semibold text-white group-hover:underline">{title}</span>
                  <span className="block text-sm text-muted-foreground">{tagline}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
