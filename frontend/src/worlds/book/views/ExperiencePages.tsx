import { useExperience } from '@/api/queries'
import type { Experience } from '@/api/schemas'
import { Spread } from '../Spread'

export function ExperiencePages() {
  const [latest, ...earlier] = useExperience()

  return (
    <Spread
      left={
        <>
          <h1 className="book-title mb-10 text-[clamp(2rem,12vw,3rem)] lg:text-6xl">Experience</h1>
          {latest && <Role {...latest} />}
        </>
      }
      right={
        <div className="space-y-10 lg:pt-[6.3rem]">
          {earlier.map((role) => (
            <Role key={role.company} {...role} />
          ))}
        </div>
      }
    />
  )
}

function Role({ company, role, start, end, summary, highlights }: Experience) {
  return (
    <article className="max-w-[58ch]">
      <h2 className="text-[1.625rem]">{company}</h2>
      <p className="text-muted-foreground italic">
        {role}, {start} to {end.toLowerCase()}
      </p>
      <p className="mt-3">{summary}</p>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-ribbon">
        {highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </article>
  )
}
