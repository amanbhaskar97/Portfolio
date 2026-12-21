import { Mail } from 'lucide-react'
import { useProfile } from '@/api/queries'
import { ContactForm } from '@/features/contact/ContactForm'
import { useContactForm } from '@/features/contact/useContactForm'
import { Page, PageHeader } from '../PageHeader'

export function ContactView() {
  const { email, availability, links } = useProfile()
  const contact = useContactForm()

  return (
    <Page>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-20">
        <div>
          <PageHeader eyebrow={availability} title="Let's talk.">
            <p>A role, a project or a question about something here: all are welcome. I usually reply within two days.</p>
          </PageHeader>
          <a href={`mailto:${email}`} className="studio-float mt-10 inline-flex max-w-full items-center gap-4 p-4 pr-6 hover:border-leaf">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lime text-forest">
              <Mail className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted-foreground">Or email me directly</span>
              <span className="block truncate font-semibold">{email}</span>
            </span>
          </a>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {links.map(({ label, url }) => (
              <li key={label}>
                <a className="studio-link" href={url}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="studio-form studio-card p-6 sm:p-8 lg:mt-4">
          <ContactForm contact={contact} />
        </div>
      </div>
    </Page>
  )
}
