import Drawer from '@mui/material/Drawer'
import { Code, Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router'
import { useProfile } from '@/api/queries'
import { Button } from '@/components/ui/button'
import { useWorldSwitch } from '@/features/theme/useWorldSwitch'
import { useFocusOnNavigate } from '../useFocusOnNavigate'
import { BookLink } from './BookLink'
import { Shelf } from './Shelf'
import { useBook } from './useBook'
import { AboutPages } from './views/AboutPages'
import { ContactPages } from './views/ContactPages'
import { ContentsPages } from './views/ContentsPages'
import { ExperiencePages } from './views/ExperiencePages'
import { MissingPages } from './views/MissingPages'
import { ProjectPages } from './views/ProjectPages'
import { SkillsPages } from './views/SkillsPages'
import { WorkPages } from './views/WorkPages'

export default function BookWorld() {
  return (
    <Routes>
      <Route element={<BookShell />}>
        <Route index element={<ContentsPages />} />
        <Route path="about" element={<AboutPages />} />
        <Route path="projects" element={<WorkPages />} />
        <Route path="projects/:slug" element={<ProjectPages />} />
        <Route path="experience" element={<ExperiencePages />} />
        <Route path="skills" element={<SkillsPages />} />
        <Route path="contact" element={<ContactPages />} />
        <Route path="*" element={<MissingPages />} />
      </Route>
    </Routes>
  )
}

function BookShell() {
  const { pathname } = useLocation()
  const { name } = useProfile()
  const { spreads } = useBook()
  const switchWorld = useWorldSwitch()
  const main = useFocusOnNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const chapters = spreads.filter(({ path }) => !path.startsWith('/projects/'))

  useArrowKeys()

  const isCurrent = (path: string) => pathname === path || (path === '/projects' && pathname.startsWith('/projects/'))

  return (
    <div className="book-room px-[max(0.5rem,env(safe-area-inset-left),env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] pb-6 sm:px-[max(1.5rem,env(safe-area-inset-left),env(safe-area-inset-right))] lg:px-10">
      <Shelf />
      <a href="#page" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-3">
        Skip to the page
      </a>
      <div className="mx-auto max-w-[84rem]">
        <header className="flex items-end justify-between gap-2 px-1 sm:px-3 lg:px-8">
          <nav aria-label="Chapters" className="hidden gap-1 lg:flex">
            {chapters.map(({ path, title }) => (
              <BookLink key={path} to={path} className="index-tab" aria-current={isCurrent(path) ? 'page' : undefined}>
                {title}
              </BookLink>
            ))}
          </nav>
          <Button variant="secondary" className="mb-2 lg:hidden" onClick={() => setMenuOpen(true)}>
            <Menu aria-hidden="true" />
            Contents
          </Button>
          <Button className="mb-2 bg-ribbon hover:bg-[#8f1722]" onClick={() => void switchWorld()}>
            <Code aria-hidden="true" />
            <span className="max-[25rem]:hidden">Open the code editor</span>
            <span className="min-[25.01rem]:hidden">Open editor</span>
          </Button>
        </header>
        <div className="book-cover">
          <main id="page" ref={main} tabIndex={-1}>
            <Outlet />
          </main>
        </div>
      </div>
      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)}>
        <nav aria-label="Chapters" className="w-72 max-w-[85vw] p-6 font-book">
          <p className="mb-4 text-2xl font-semibold">{name}</p>
          {chapters.map(({ path, title }) => (
            <BookLink
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              aria-current={isCurrent(path) ? 'page' : undefined}
              className="block border-b py-3 text-lg aria-[current]:font-bold"
            >
              {title}
            </BookLink>
          ))}
        </nav>
      </Drawer>
    </div>
  )
}

/** Left and right arrows turn the page, unless someone is typing or scrolling code. */
function useArrowKeys() {
  const { previous, next, turnTo } = useBook()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.target instanceof Element && event.target.closest('input, textarea, pre, [role="dialog"]')) return
      const target = event.key === 'ArrowRight' ? next : event.key === 'ArrowLeft' ? previous : undefined
      if (target) turnTo(target.path)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })
}
