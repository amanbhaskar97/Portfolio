import { z } from 'zod'

const profile = z.object({
  sample: z.boolean(),
  name: z.string(),
  role: z.string(),
  headline: z.string(),
  location: z.string(),
  availability: z.string(),
  email: z.string(),
  bio: z.array(z.string()),
  principles: z.array(z.object({ title: z.string(), body: z.string() })),
  links: z.array(z.object({ label: z.string(), url: z.url() })),
})

const project = z.object({
  slug: z.string(),
  title: z.string(),
  tagline: z.string(),
  year: z.string(),
  role: z.string(),
  summary: z.string(),
  problem: z.string(),
  approach: z.array(z.string()),
  outcome: z.string(),
  stack: z.array(z.string()),
  logo: z.string(),
  repoUrl: z.url().nullable(),
  liveUrl: z.url().nullable(),
  snippet: z.object({
    filename: z.string(),
    language: z.enum(['java', 'typescript', 'python']),
    code: z.string(),
  }),
})

const experience = z.object({
  company: z.string(),
  role: z.string(),
  start: z.string(),
  end: z.string(),
  summary: z.string(),
  highlights: z.array(z.string()),
})

const skillGroup = z.object({
  group: z.string(),
  items: z.array(z.object({ name: z.string(), logo: z.string(), note: z.string() })),
})

export const portfolioSchema = z.object({
  profile,
  projects: z.array(project),
  experience: z.array(experience),
  skills: z.array(skillGroup),
})

export type Portfolio = z.infer<typeof portfolioSchema>
export type Profile = Portfolio['profile']
export type Project = Portfolio['projects'][number]
export type Experience = Portfolio['experience'][number]
export type SkillGroup = Portfolio['skills'][number]
