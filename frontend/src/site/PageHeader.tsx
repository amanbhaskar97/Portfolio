import type { ReactNode } from 'react'

/** Eyebrow, big title and an optional lede, the same on every inner page. */
export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="studio-rise max-w-[60rem]">
      <p className="studio-pill mb-5 bg-lime-soft text-forest">
        <span className="size-2 rounded-full bg-leaf" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 className="studio-display text-[clamp(2.6rem,8vw,6rem)]">{title}</h1>
      {children && <div className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">{children}</div>}
    </div>
  )
}

/** Padding shared by every inner page, so content lines up with the header. */
export function Page({ children }: { children: ReactNode }) {
  return <div className="px-5 pt-12 pb-16 sm:px-8 lg:px-14 lg:pt-20 lg:pb-24">{children}</div>
}
