import type { Project } from '@/api/schemas'

export type EditorFile = { path: string; name: string; title: string; logo: string; folder?: string }

const extensions = { java: 'java', typescript: 'ts', python: 'py' }

/** Every page of the site as a file in the editor. */
export function listFiles(projects: Project[]): EditorFile[] {
  return [
    { path: '/', name: 'README.md', title: 'Home', logo: 'markdown' },
    { path: '/about', name: 'about.ts', title: 'About', logo: 'typescript' },
    { path: '/projects', name: 'projects', title: 'Work', logo: 'folder' },
    ...projects.map(({ slug, title, snippet, logo }) => ({
      path: `/projects/${slug}`,
      name: `${slug}.${snippet.filename.endsWith('.tsx') ? 'tsx' : extensions[snippet.language]}`,
      title,
      logo,
      folder: 'projects',
    })),
    { path: '/experience', name: 'experience.log', title: 'Experience', logo: 'git' },
    { path: '/skills', name: 'skills.json', title: 'Skills', logo: 'json' },
    { path: '/contact', name: 'contact.ts', title: 'Contact', logo: 'typescript' },
  ]
}
