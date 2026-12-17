import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, type AxiosResponse } from 'axios'
import { afterEach, expect, test, vi } from 'vitest'
import { api } from '@/api/client'
import { useProfile } from '@/api/queries'
import { ContactForm } from '@/features/contact/ContactForm'
import { contactSchema } from '@/features/contact/schema'
import { useContactForm } from '@/features/contact/useContactForm'

afterEach(() => vi.restoreAllMocks())

function Harness() {
  return <ContactForm contact={useContactForm()} />
}

function renderWithClient(element: React.ReactElement) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(<QueryClientProvider client={client}>{element}</QueryClientProvider>)
}

async function fillIn() {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Your name'), 'Sam Lee')
  await user.type(screen.getByLabelText('Your email'), 'sam@example.com')
  await user.type(screen.getByLabelText('Message'), 'Hello, I would like to talk about a role.')
  await user.click(screen.getByRole('button', { name: 'Send message' }))
}

test('schema trims and checks each field', () => {
  const valid = { name: ' Sam Lee ', email: ' sam@example.com ', message: 'x'.repeat(20), website: '' }
  expect(contactSchema.parse(valid)).toMatchObject({ name: 'Sam Lee', email: 'sam@example.com' })
  expect(contactSchema.safeParse({ ...valid, email: 'nope' }).success).toBe(false)
  expect(contactSchema.safeParse({ ...valid, message: 'short' }).success).toBe(false)
})

test('sends a valid message and confirms it', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(new Error('offline'))
  const post = vi.spyOn(api, 'post').mockResolvedValue({ status: 201 })
  renderWithClient(<Harness />)
  await fillIn()
  expect(await screen.findByText('Message sent')).toBeInTheDocument()
  expect(post).toHaveBeenCalledWith('/api/contact', expect.objectContaining({ name: 'Sam Lee', website: '' }))
})

test('explains empty fields without calling the server', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(new Error('offline'))
  const post = vi.spyOn(api, 'post')
  renderWithClient(<Harness />)
  await userEvent.click(screen.getByRole('button', { name: 'Send message' }))
  expect(await screen.findByText('Enter your name.')).toBeInTheDocument()
  expect(post).not.toHaveBeenCalled()
})

test('keeps the text when the server cannot be reached', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(new Error('offline'))
  vi.spyOn(api, 'post').mockRejectedValue(new AxiosError('Network Error'))
  renderWithClient(<Harness />)
  await fillIn()
  expect(await screen.findByRole('alert')).toHaveTextContent('could not be reached')
  expect(screen.getByLabelText('Your name')).toHaveValue('Sam Lee')
})

test('shows field errors from the server', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(new Error('offline'))
  const response = { status: 400, data: { errors: { email: 'That address bounced.' } } } as AxiosResponse
  vi.spyOn(api, 'post').mockRejectedValue(new AxiosError('Bad', 'ERR', undefined, undefined, response))
  renderWithClient(<Harness />)
  await fillIn()
  expect(await screen.findByText('That address bounced.')).toBeInTheDocument()
})

test('shows built-in content when the API is down', async () => {
  const get = vi.spyOn(api, 'get').mockRejectedValue(new Error('offline'))
  function Name() {
    return <p>{useProfile().name}</p>
  }
  const { container } = renderWithClient(<Name />)
  await vi.waitFor(() => expect(get).toHaveBeenCalled())
  expect(container.textContent).not.toBe('')
})
