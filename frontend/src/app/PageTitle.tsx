import { useLocation } from 'react-router'
import { useProfile, useProjects } from '@/api/queries'

const titles: Record<string, string> = {
  '/about': 'About',
  '/projects': 'Work',
  '/experience': 'Experience',
  '/skills': 'Skills',
  '/contact': 'Contact',
}

export function PageTitle() {
  const { pathname } = useLocation()
  const { name, role } = useProfile()
  const project = useProjects().find(({ slug }) => pathname === `/projects/${slug}`)
  const page = pathname === '/' ? null : (titles[pathname] ?? project?.title ?? 'Page not found')

  return <title>{page ? `${page} | ${name}` : `${name}, ${role.toLowerCase()}`}</title>
}
