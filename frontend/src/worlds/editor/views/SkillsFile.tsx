import { useSkills } from '@/api/queries'
import { Logo } from '@/components/Logo'
import { PreviewHeading, PreviewTitle, SplitView } from '../SplitView'

export function SkillsFile() {
  const skills = useSkills()
  const summary = Object.fromEntries(skills.map(({ group, items }) => [group, items.map(({ name }) => name)]))

  return (
    <SplitView code={JSON.stringify(summary, null, 2)} label="Code of skills.json">
      <PreviewTitle>Skills</PreviewTitle>
      {skills.map(({ group, items }) => (
        <section key={group}>
          <PreviewHeading>{group}</PreviewHeading>
          <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {items.map(({ name, logo, note }) => (
              <li key={name} className="flex gap-4">
                <Logo name={logo} className="mt-1 size-9" />
                <div>
                  <p className="font-semibold text-white">{name}</p>
                  <p className="text-sm text-muted-foreground">{note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </SplitView>
  )
}
