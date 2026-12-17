import Drawer from '@mui/material/Drawer'
import { BookOpen, BriefcaseBusiness, ChevronRight, Files, GitBranch, Mail, Menu, Search } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, Outlet, Route, Routes, useLocation } from 'react-router'
import { useIsOffline, useProfile, useProjects } from '@/api/queries'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useWorldSwitch } from '@/features/theme/useWorldSwitch'
import { useFocusOnNavigate } from '../useFocusOnNavigate'
import { drawerSet, explorerToggled, paletteSet } from './editorSlice'
import { EditorTabs } from './EditorTabs'
import { Explorer } from './Explorer'
import { listFiles } from './files'
import { Palette } from './Palette'
import { AboutFile } from './views/AboutFile'
import { ContactFile } from './views/ContactFile'
import { ExperienceFile } from './views/ExperienceFile'
import { MissingFile } from './views/MissingFile'
import { ProjectFile } from './views/ProjectFile'
import { ProjectsFolder } from './views/ProjectsFolder'
import { ReadmeFile } from './views/ReadmeFile'
import { SkillsFile } from './views/SkillsFile'

export default function EditorWorld() {
  return (
    <Routes>
      <Route element={<EditorShell />}>
        <Route index element={<ReadmeFile />} />
        <Route path="about" element={<AboutFile />} />
        <Route path="projects" element={<ProjectsFolder />} />
        <Route path="projects/:slug" element={<ProjectFile />} />
        <Route path="experience" element={<ExperienceFile />} />
        <Route path="skills" element={<SkillsFile />} />
        <Route path="contact" element={<ContactFile />} />
        <Route path="*" element={<MissingFile />} />
      </Route>
    </Routes>
  )
}

function EditorShell() {
  const { pathname } = useLocation()
  const { name } = useProfile()
  const { explorerOpen, drawerOpen } = useAppSelector((state) => state.editor)
  const dispatch = useAppDispatch()
  const switchWorld = useWorldSwitch()
  const main = useFocusOnNavigate()
  const file = listFiles(useProjects()).find(({ path }) => path === pathname)

  return (
    <div className="editor-room">
      <a href="#file" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-3">
        Skip to the page
      </a>
      <header className="flex min-w-0 items-center gap-1 border-b bg-chrome px-1 py-1.5 sm:gap-3 sm:px-2 short:py-0.5">
        <Button variant="ghost" size="icon" className="md:hidden short:inline-flex!" onClick={() => dispatch(drawerSet(true))}>
          <Menu aria-hidden="true" />
          <span className="sr-only">Open the file list</span>
        </Button>
        <Link to="/" className="min-w-0 truncate px-2 py-1 font-semibold text-white">
          {name}
        </Link>
        <button
          type="button"
          onClick={() => dispatch(paletteSet(true))}
          className="ml-auto flex h-9 items-center sm:mx-auto sm:h-8 sm:w-full sm:max-w-md gap-2 rounded-md border border-[#454545] bg-[#222] px-3 text-sm text-muted-foreground hover:bg-[#2a2a2a]"
        >
          <Search className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate max-sm:sr-only">Go to a page or run a command</span>
          <kbd className="ml-auto font-ui text-xs whitespace-nowrap max-sm:hidden">Ctrl K</kbd>
        </button>
        <Button size="sm" aria-label="Open the book" className="max-sm:h-9 bg-[#e7c565] text-[#2a2118] hover:bg-[#f3dfa2]" onClick={() => void switchWorld()}>
          <BookOpen aria-hidden="true" />
          <span className="max-[25rem]:hidden">Open the book</span>
            <span className="min-[25.01rem]:hidden">Book</span>
        </Button>
      </header>

      <div className="flex min-h-0">
        <div className="hidden w-12 shrink-0 flex-col items-center border-r bg-chrome py-1 md:flex short:hidden!">
          <Activity label={explorerOpen ? 'Hide the file list' : 'Show the file list'} active={false}>
            <button type="button" aria-expanded={explorerOpen} onClick={() => dispatch(explorerToggled())}>
              <Files aria-hidden="true" />
            </button>
          </Activity>
          <Activity label="Work" active={pathname.startsWith('/projects')}>
            <Link to="/projects">
              <BriefcaseBusiness aria-hidden="true" />
            </Link>
          </Activity>
          <Activity label="Experience" active={pathname === '/experience'}>
            <Link to="/experience">
              <GitBranch aria-hidden="true" />
            </Link>
          </Activity>
          <Activity label="Contact" active={pathname === '/contact'}>
            <Link to="/contact">
              <Mail aria-hidden="true" />
            </Link>
          </Activity>
        </div>
        {explorerOpen && (
          <div className="hidden w-56 shrink-0 border-r md:block short:hidden!">
            <Explorer />
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          <EditorTabs />
          {file && (
            <p className="flex items-center gap-1 px-4 py-1 text-xs text-muted-foreground short:hidden">
              portfolio
              {[file.folder, file.name].filter(Boolean).map((part) => (
                <span key={part} className="flex items-center gap-1">
                  <ChevronRight className="size-3" aria-hidden="true" />
                  {part}
                </span>
              ))}
            </p>
          )}
          <main id="file" key={pathname} ref={main} tabIndex={-1} className="min-h-0 flex-1 bg-background [&>*]:h-full">
            <Outlet />
          </main>
        </div>
      </div>

      <StatusBar fileName={file?.name ?? 'No file'} />
      <Drawer open={drawerOpen} onClose={() => dispatch(drawerSet(false))}>
        <div className="h-full w-72 max-w-[85vw]">
          <Explorer onOpen={() => dispatch(drawerSet(false))} />
        </div>
      </Drawer>
      <Palette />
    </div>
  )
}

/** One icon in the side bar. The child is the link or button; this adds its name and look. */
function Activity({ label, active, children }: { label: string; active: boolean; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          asChild
          variant="ghost"
          aria-label={label}
          className={`h-12 w-full rounded-none border-l-2 hover:bg-transparent hover:text-white dark:hover:bg-transparent [&_svg]:!size-6 ${
            active ? 'border-l-primary text-white' : 'border-l-transparent text-[#868686]'
          }`}
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

function StatusBar({ fileName }: { fileName: string }) {
  const { sample, availability } = useProfile()
  const offline = useIsOffline()

  return (
    <footer className="flex items-center gap-5 border-t bg-chrome px-3 py-0.5 text-xs whitespace-nowrap short:hidden">
      <span className="truncate">{availability}</span>
      <span className="ml-auto flex gap-5">
        {offline && <span>Showing saved content</span>}
        {sample && <span className="text-[#cca700]">Sample content</span>}
        <span className="max-sm:hidden">{fileName}</span>
      </span>
    </footer>
  )
}
