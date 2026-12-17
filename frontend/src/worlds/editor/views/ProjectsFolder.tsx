import { Link } from 'react-router'
import { useProjects } from '@/api/queries'
import { Logo } from '@/components/Logo'
import { PreviewTitle } from '../SplitView'

export function ProjectsFolder() {
  return (
    <div className="overflow-y-auto px-5 py-8 sm:px-12 sm:py-10">
      <PreviewTitle>Work</PreviewTitle>
      <ul className="mt-6 max-w-[64rem] border-t">
        {useProjects().map(({ slug, title, year, summary, stack, logo }) => (
          <li key={slug} className="border-b">
            <Link
              to={`/projects/${slug}`}
              className="group grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[4rem_minmax(0,1fr)_3rem]"
            >
              <Logo name={logo} className="size-12" />
              <div>
                <h2 className="text-2xl font-semibold text-white group-hover:underline">{title}</h2>
                <p className="mt-1 max-w-[68ch]">{summary}</p>
                <p className="mt-2 text-sm text-muted-foreground">{stack.join(', ')}</p>
              </div>
              <p className="text-muted-foreground sm:pt-1.5">{year}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
