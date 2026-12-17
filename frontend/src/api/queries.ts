import bundled from '@content/portfolio.json'
import { useQuery } from '@tanstack/react-query'
import { api } from './client'
import { portfolioSchema, type Portfolio } from './schemas'

const bundledPortfolio = portfolioSchema.parse(bundled)

/**
 * Starts from the copy built into the site, then replaces it with the API's answer.
 * If the API is down or returns something unexpected, the built-in copy stays on screen.
 */
function useContent<K extends keyof Portfolio>(key: K) {
  const { data, isError } = useQuery<Portfolio[K]>({
    queryKey: ['content', key],
    queryFn: async ({ signal }) => {
      const { data } = await api.get<unknown>(`/api/${key}`, { signal })
      return portfolioSchema.shape[key].parse(data) as Portfolio[K]
    },
    initialData: bundledPortfolio[key],
    initialDataUpdatedAt: 0,
  })
  return { data: data ?? bundledPortfolio[key], isError }
}

export const useProfile = () => useContent('profile').data
export const useProjects = () => useContent('projects').data
export const useExperience = () => useContent('experience').data
export const useSkills = () => useContent('skills').data

/** True when the API could not be reached and the built-in copy is showing. */
export const useIsOffline = () => useContent('profile').isError
