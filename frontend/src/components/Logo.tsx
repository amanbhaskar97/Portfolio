import { cn } from 'cn'

const files = import.meta.glob<string>('../assets/logos/*.svg', { eager: true, query: '?url', import: 'default' })

/** Decorative: always place it next to the name it stands for. */
export function Logo({ name, className }: { name: string; className?: string }) {
  const src = files[`../assets/logos/${name}.svg`]
  return src ? <img src={src} alt="" className={cn('size-4 shrink-0', className)} /> : null
}
