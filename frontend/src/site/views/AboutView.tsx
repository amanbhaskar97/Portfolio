import { MapPin } from 'lucide-react'
import { useProfile } from '@/api/queries'
import { Page, PageHeader } from '../PageHeader'

export function AboutView() {
  const { bio, principles, location, availability, links } = useProfile()

  return (
    <Page>
      <PageHeader eyebrow="About" title="A bit about me" />

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
          {bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-6 text-base">
            <span className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4 text-leaf" aria-hidden="true" />
              {location}. {availability}.
            </span>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {links.map(({ label, url }) => (
                <li key={label}>
                  <a className="studio-link" href={url}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section aria-labelledby="principles">
          <h2 id="principles" className="studio-title mb-6 text-3xl">
            How I work
          </h2>
          <ol className="space-y-4">
            {principles.map(({ title, body }, index) => (
              <li key={title} className="studio-card flex gap-5 p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lime text-sm font-bold text-forest" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="block text-xl leading-snug font-semibold tracking-[-0.02em]">{title}</span>
                  <span className="mt-1.5 block text-muted-foreground">{body}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Page>
  )
}
