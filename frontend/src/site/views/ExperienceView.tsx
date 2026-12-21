import { useExperience } from '@/api/queries'
import { Page, PageHeader } from '../PageHeader'

export function ExperienceView() {
  const experience = useExperience()

  return (
    <Page>
      <PageHeader eyebrow="Experience" title="Where I've worked" />

      <ol className="mt-14 border-t">
        {experience.map(({ company, role, start, end, summary, highlights }, index) => (
          <li key={company} className="grid gap-4 border-b py-10 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
            <div>
              <p className={`studio-pill ${index === 0 && end === 'Present' ? 'bg-lime text-forest' : 'bg-muted'}`}>
                {start} – {end}
              </p>
            </div>
            <article className="max-w-[62ch]">
              <h2 className="studio-title text-[clamp(1.9rem,3.5vw,2.6rem)]">{company}</h2>
              <p className="mt-1 text-lg font-medium text-leaf">{role}</p>
              <p className="mt-4 text-lg leading-relaxed">{summary}</p>
              <ul className="mt-5 space-y-2.5">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-muted-foreground">
                    <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Page>
  )
}
