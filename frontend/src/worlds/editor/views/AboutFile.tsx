import { useProfile } from '@/api/queries'
import { PreviewHeading, PreviewTitle, SplitView } from '../SplitView'

export function AboutFile() {
  const profile = useProfile()
  const { bio, principles, links } = profile
  const firstName = profile.name.split(' ')[0].toLowerCase()

  const code = `import type { Developer } from "./types";

/** The short version. The long one is in the preview. */
export const ${firstName}: Developer = {
  name: ${JSON.stringify(profile.name)},
  role: ${JSON.stringify(profile.role)},
  location: ${JSON.stringify(profile.location)},
  status: ${JSON.stringify(profile.availability)},

  principles: [
${principles.map(({ title }) => `    ${JSON.stringify(title)},`).join('\n')}
  ],
};

export default ${firstName};`

  return (
    <SplitView code={code} label="Code of about.ts">
      <PreviewTitle>About</PreviewTitle>
      <div className="mt-5 space-y-4 text-base">
        {bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <PreviewHeading>How I work</PreviewHeading>
      <dl className="mt-4 space-y-4">
        {principles.map(({ title, body }) => (
          <div key={title}>
            <dt className="font-semibold text-white">{title}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
      <PreviewHeading>Elsewhere</PreviewHeading>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        {links.map(({ label, url }) => (
          <li key={label}>
            <a className="editor-link" href={url}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </SplitView>
  )
}
