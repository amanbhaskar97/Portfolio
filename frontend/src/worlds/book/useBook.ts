import { useLocation, useNavigate } from 'react-router'
import { useProjects } from '@/api/queries'
import { runTransition } from '@/features/theme/transition'
import { bindPages } from './pages'

export function useBook() {
  const spreads = bindPages(useProjects())
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const index = spreads.findIndex(({ path }) => path === pathname)

  function turnTo(path: string) {
    if (path === pathname) return
    const target = spreads.findIndex((spread) => spread.path === path)
    void runTransition(target >= index ? 'turn-forward' : 'turn-back', async () => {
      await navigate(path, { flushSync: true })
    })
  }

  return {
    spreads,
    turnTo,
    current: spreads[index],
    previous: index > 0 ? spreads[index - 1] : undefined,
    next: index >= 0 ? spreads[index + 1] : undefined,
    pageOf: (path: string) => spreads.find((spread) => spread.path === path)?.page,
  }
}
