import { useProfile } from '@/api/queries'
import { Spread } from '../Spread'

export function AboutPages() {
  const { bio, principles, location, availability, links } = useProfile()

  return (
    <Spread
      left={
        <>
          <h1 className="book-title mb-8 text-[clamp(2rem,12vw,3rem)] lg:text-6xl">About</h1>
          <div className="max-w-[62ch] space-y-4 text-lg">
            {bio.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? 'drop-cap' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </>
      }
      right={
        <>
          <h2 className="mb-5 text-3xl">How I work</h2>
          <dl className="max-w-[58ch] space-y-5">
            {principles.map(({ title, body }) => (
              <div key={title}>
                <dt className="text-xl font-semibold">{title}</dt>
                <dd className="mt-1">{body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 border-t pt-5">
            <p>
              Based in {location}. {availability}.
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {links.map(({ label, url }) => (
                <li key={label}>
                  <a className="ink-link" href={url}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </>
      }
    />
  )
}
