import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { useForm } from 'react-hook-form'
import { api } from '@/api/client'
import { contactSchema, type ContactValues } from './schema'

type Problem = { detail?: string; errors?: Partial<Record<keyof ContactValues, string>> }

export function useContactForm() {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '', website: '' },
  })

  const mutation = useMutation({
    mutationFn: (values: ContactValues) => api.post('/api/contact', values),
    onSuccess: () => form.reset(),
    onError: (error) => {
      const problem = isAxiosError<Problem>(error) ? error.response?.data : undefined
      for (const [field, message] of Object.entries(problem?.errors ?? {})) {
        form.setError(field as keyof ContactValues, { message })
      }
    },
  })

  return {
    form,
    submit: form.handleSubmit((values) => mutation.mutate(values)),
    isSending: mutation.isPending,
    isSent: mutation.isSuccess,
    startAnother: mutation.reset,
    failure: mutation.isError ? describeFailure(mutation.error) : null,
  }
}

function describeFailure(error: Error) {
  if (isAxiosError<Problem>(error)) {
    if (error.response?.status === 429) return 'You have sent several messages already. Try again in ten minutes.'
    if (error.response?.status === 400) return 'Some fields need another look.'
  }
  return 'The message was not sent because the server could not be reached. Your text is still here, so you can try again or email me instead.'
}
