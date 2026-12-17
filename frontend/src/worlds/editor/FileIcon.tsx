import { Braces, Folder, Info } from 'lucide-react'
import { Logo } from '@/components/Logo'

export function FileIcon({ logo }: { logo: string }) {
  if (logo === 'markdown') return <Info className="size-4 shrink-0 text-[#519aba]" aria-hidden="true" />
  if (logo === 'json') return <Braces className="size-4 shrink-0 text-[#cbcb41]" aria-hidden="true" />
  if (logo === 'folder') return <Folder className="size-4 shrink-0 text-[#c09553]" aria-hidden="true" />
  return <Logo name={logo} />
}
