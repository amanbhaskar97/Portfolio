import { useExperience } from '@/api/queries'
import { PreviewTitle } from '../SplitView'

/** Roles as a commit history, newest first. */
export function ExperienceFile() {
  return (
    <div className="overflow-y-auto px-5 py-8 sm:px-12 sm:py-10">
      <PreviewTitle>Experience</PreviewTitle>
      <ol className="mt-8 ml-2 max-w-[48rem] border-l-2 border-[#4ec9b0]">
        {useExperience().map(({ company, role, start, end, summary, highlights }, index) => (
          <li key={company} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute top-2 -left-[9px] size-4 rounded-full border-2 border-[#4ec9b0] ${
                index === 0 ? 'bg-[#4ec9b0]' : 'bg-background'
              }`}
            />
            <h2 className="text-xl font-semibold text-white">
              {role} at {company}
            </h2>
            <p className="text-muted-foreground">
              {start} to {end.toLowerCase()}
            </p>
            <p className="mt-3">{summary}</p>
            <ul className="mt-3 space-y-1.5">
              {highlights.map((highlight) => (
                <li key={highlight} className="grid grid-cols-[1.25rem_1fr]">
                  <span aria-hidden="true" className="font-code text-[#b5cea8]">
                    +
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}
