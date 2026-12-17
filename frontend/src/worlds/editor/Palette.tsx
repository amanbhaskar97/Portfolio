import { BookOpen, Copy } from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useProfile, useProjects } from '@/api/queries'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { useWorldSwitch } from '@/features/theme/useWorldSwitch'
import { paletteSet } from './editorSlice'
import { FileIcon } from './FileIcon'
import { listFiles } from './files'

export function Palette() {
  const open = useAppSelector((state) => state.editor.paletteOpen)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const switchWorld = useWorldSwitch()
  const files = listFiles(useProjects())
  const { email } = useProfile()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        dispatch(paletteSet(true))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      dispatch(paletteSet(false))
    }
  }, [dispatch])

  const run = (action: () => void) => () => {
    dispatch(paletteSet(false))
    action()
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      toast.success('Email address copied')
    } catch {
      toast.error(`The browser blocked copying. The address is ${email}`)
    }
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={(value) => dispatch(paletteSet(value))}
      title="Go to a page or run a command"
      description="Type to filter, then press Enter."
      showCloseButton={false}
      className="top-[4.5rem] translate-y-0"
    >
      <CommandInput placeholder="Go to a page or run a command" />
      <CommandList>
        <CommandEmpty>Nothing matches. Try a project name or "contact".</CommandEmpty>
        <CommandGroup heading="Pages">
          {files.map(({ path, name, title, logo }) => (
            <CommandItem key={path} value={`${title} ${name}`} onSelect={run(() => void navigate(path))}>
              <FileIcon logo={logo} />
              {title}
              <span className="ml-auto text-xs text-muted-foreground">{name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Commands">
          <CommandItem onSelect={run(() => void switchWorld())}>
            <BookOpen />
            Open the book
          </CommandItem>
          <CommandItem onSelect={run(() => void copyEmail())}>
            <Copy />
            Copy email address
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
