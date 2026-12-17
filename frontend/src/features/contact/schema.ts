import { z } from 'zod'

/** Limits match ContactRequest.java in the backend. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(80, 'Use 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .max(254, 'Use 254 characters or fewer.')
    .pipe(z.email('Enter an email address like name@example.com.')),
  message: z
    .string()
    .trim()
    .min(20, 'Write at least 20 characters, so I know how to help.')
    .max(2000, 'Use 2,000 characters or fewer.'),
  /** Hidden from people. Only bots fill it in. */
  website: z.string(),
})

export type ContactValues = z.infer<typeof contactSchema>
