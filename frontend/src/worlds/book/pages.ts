import type { Project } from '@/api/schemas'

export type BookSpread = { path: string; title: string; page: number }

/** Every spread in reading order. Each one takes two page numbers, left then right. */
export function bindPages(projects: Project[]): BookSpread[] {
  return [
    { path: '/', title: 'Contents' },
    { path: '/about', title: 'About' },
    { path: '/projects', title: 'Work' },
    ...projects.map(({ slug, title }) => ({ path: `/projects/${slug}`, title })),
    { path: '/experience', title: 'Experience' },
    { path: '/skills', title: 'Skills' },
    { path: '/contact', title: 'Contact' },
  ].map((spread, index) => ({ ...spread, page: index * 2 + 1 }))
}
