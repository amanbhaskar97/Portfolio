import type { ComponentProps } from 'react'
import { useProfile } from '@/api/queries'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { ContactValues } from './schema'
import type { useContactForm } from './useContactForm'

/** The contact form. Its look comes from the theme tokens in index.css. */
export function ContactForm({ contact }: { contact: ReturnType<typeof useContactForm> }) {
  const { form, submit, isSending, isSent, startAnother, failure } = contact
  const { email } = useProfile()
  const { errors } = form.formState

  if (isSent) {
    return (
      <div role="status" className="space-y-4">
        <p className="text-xl font-semibold">Message sent</p>
        <p>Thank you for writing. I'll reply to the address you gave, usually within two days.</p>
        <Button variant="outline" onClick={startAnother}>
          Write another message
        </Button>
      </div>
    )
  }

  const field = (name: keyof ContactValues) => ({
    id: name,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    ...form.register(name),
  })

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Field name="name" label="Your name" error={errors.name?.message}>
        <Input autoComplete="name" {...field('name')} />
      </Field>
      <Field name="email" label="Your email" error={errors.email?.message}>
        <Input type="email" autoComplete="email" {...field('email')} />
      </Field>
      <Field name="message" label="Message" error={errors.message?.message}>
        <Textarea className="min-h-36" {...field('message')} />
      </Field>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...form.register('website')} />
      </div>
      {failure && (
        <p role="alert" className="border-l-4 border-destructive pl-3 text-sm">
          {failure}{' '}
          <a className="underline" href={`mailto:${email}`}>
            {email}
          </a>
        </p>
      )}
      <Button type="submit" size="lg" disabled={isSending}>
        {isSending ? 'Sending message' : 'Send message'}
      </Button>
    </form>
  )
}

function Field({ name, label, error, children }: ComponentProps<'div'> & { name: string; label: string; error?: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
