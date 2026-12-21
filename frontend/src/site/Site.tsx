import Drawer from '@mui/material/Drawer'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, Outlet, Route, Routes, useLocation } from 'react-router'
import { useProfile } from '@/api/queries'
import { Button } from '@/components/ui/button'
import { useFocusOnNavigate } from './useFocusOnNavigate'
import { Monogram } from './Monogram'
import { AboutView } from './views/AboutView'
import { ContactView } from './views/ContactView'
import { ExperienceView } from './views/ExperienceView'
import { HomeView } from './views/HomeView'
import { MissingView } from './views/MissingView'
import { ProjectView } from './views/ProjectView'
import { SkillsView } from './views/SkillsView'
import { WorkView } from './views/WorkView'

export function Site() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<HomeView />} />
        <Route path="about" element={<AboutView />} />
        <Route path="projects" element={<WorkView />} />
        <Route path="projects/:slug" element={<ProjectView />} />
        <Route path="experience" element={<ExperienceView />} />
        <Route path="skills" element={<SkillsView />} />
        <Route path="contact" element={<ContactView />} />
        <Route path="*" element={<MissingView />} />
      </Route>
    </Routes>
  )
}

const sections = [
  { path: '/about', title: 'About' },
  { path: '/projects', title: 'Work' },
  { path: '/experience', title: 'Experience' },
  { path: '/skills', title: 'Skills' },
]

function Shell() {
  const { pathname } = useLocation()
  const { name, sample, links } = useProfile()
  const main = useFocusOnNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const isCurrent = (path: string) => pathname === path || (path === '/projects' && pathname.startsWith('/projects/'))

  return (
    <div className="studio-page flex min-h-dvh flex-col px-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
      <a href="#page" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2">
        Skip to the page
      </a>
      <header className="sticky top-0 z-30 border-b border-transparent bg-white/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-[88rem] items-center gap-4 px-5 sm:px-8 lg:px-14">
          <Link to="/" className="mr-4 py-1" aria-label={`${name}, home`}>
            <Monogram name={name} />
          </Link>
          <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
            {sections.map(({ path, title }) => (
              <Link key={path} to={path} className="studio-nav-link" aria-current={isCurrent(path) ? 'page' : undefined}>
                {title}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <Button asChild className="rounded-full px-5 max-[22rem]:hidden">
              <Link to="/contact" aria-current={isCurrent('/contact') ? 'page' : undefined}>
                Get in touch
              </Link>
            </Button>
            <Button variant="secondary" size="icon" className="rounded-full lg:hidden" aria-label="Open the menu" onClick={() => setMenuOpen(true)}>
              <Menu aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      <main id="page" ref={main} tabIndex={-1} className="mx-auto w-full max-w-[88rem] flex-1">
        <Outlet />
      </main>

      <footer className="bg-forest text-sm text-[#b9d2c4]">
        <div className="mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8 lg:px-14">
        <p>
          {name}
          {sample && ' · Sample content: the projects shown are fictional.'}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map(({ label, url }) => (
            <li key={label}>
              <a href={url} className="py-1 hover:text-lime">
                {label}
              </a>
            </li>
          ))}
        </ul>
        </div>
      </footer>

      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <nav aria-label="Sections" className="flex w-80 max-w-[85vw] flex-col p-6 font-studio">
          <div className="mb-6 flex items-center justify-between">
            <Monogram name={name} />
            <Button variant="ghost" size="icon" className="rounded-full" aria-label="Close the menu" onClick={() => setMenuOpen(false)}>
              <X aria-hidden="true" />
            </Button>
          </div>
          {[{ path: '/', title: 'Home' }, ...sections, { path: '/contact', title: 'Contact' }].map(({ path, title }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              aria-current={isCurrent(path) ? 'page' : undefined}
              className="studio-title border-b py-4 text-3xl aria-[current]:text-leaf"
            >
              {title}
            </Link>
          ))}
        </nav>
      </Drawer>
    </div>
  )
}
