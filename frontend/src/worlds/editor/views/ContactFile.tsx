import { useWatch } from 'react-hook-form'
import { useProfile } from '@/api/queries'
import { ContactForm } from '@/features/contact/ContactForm'
import { useContactForm } from '@/features/contact/useContactForm'
import { PreviewTitle, SplitView } from '../SplitView'

export function ContactFile() {
  const { name: owner, email: ownerEmail } = useProfile()
  const contact = useContactForm()
  const [name, email, message] = useWatch({ control: contact.form.control, name: ['name', 'email', 'message'] })
  const firstName = owner.split(' ')[0].toLowerCase()

  // The code fills itself in as the visitor types in the form
  const code = `import { ${firstName} } from "./about";

await ${firstName}.send({
  name: ${JSON.stringify(name)},
  email: ${JSON.stringify(email)},
  message: ${JSON.stringify(message)},
});

// Or write to ${ownerEmail}`

  return (
    <SplitView code={code} label="Code of contact.ts, filled in as you type">
      <PreviewTitle>Write to me</PreviewTitle>
      <p className="mt-4 mb-8 text-base">
        A role, a project or a question about my work: all are welcome. You can also email me at{' '}
        <a className="editor-link" href={`mailto:${ownerEmail}`}>
          {ownerEmail}
        </a>
        .
      </p>
      <ContactForm contact={contact} />
    </SplitView>
  )
}
