import { useProfile } from '@/api/queries'
import { ContactForm } from '@/features/contact/ContactForm'
import { useContactForm } from '@/features/contact/useContactForm'
import { Spread } from '../Spread'

export function ContactPages() {
  const { name, email, availability, links } = useProfile()
  const contact = useContactForm()

  return (
    <Spread
      left={
        <>
          <h1 className="book-title mb-8 text-[clamp(2rem,12vw,3rem)] lg:text-6xl">Write to me</h1>
          <div className="max-w-[50ch] space-y-4 text-lg">
            <p>A role, a project or a question about something in this book: all are welcome.</p>
            <p>{availability}.</p>
            <p>
              You can also email me at{' '}
              <a className="ink-link" href={`mailto:${email}`}>
                {email}
              </a>
              .
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {links.map(({ label, url }) => (
              <li key={label}>
                <a className="ink-link" href={url}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </>
      }
      right={
        <div className="letter max-w-[34rem]">
          <p className="mb-6 text-3xl italic">Dear {name.split(' ')[0]},</p>
          <ContactForm contact={contact} />
        </div>
      }
    />
  )
}
