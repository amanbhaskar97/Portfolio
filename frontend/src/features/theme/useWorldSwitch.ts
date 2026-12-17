import { flushSync } from 'react-dom'
import { toast } from 'sonner'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { loadWorld } from '@/worlds/load'
import { worldChanged } from './themeSlice'
import { runTransition } from './transition'

export function useWorldSwitch() {
  const world = useAppSelector((state) => state.theme.world)
  const dispatch = useAppDispatch()
  const next = world === 'book' ? 'editor' : 'book'

  return async function switchWorld() {
    // Load the other world first, so the animation never reveals an empty page
    try {
      await loadWorld(next)
    } catch {
      toast.error('The other theme did not load. Check your connection and try again.')
      return
    }
    await runTransition(`to-${next}`, () => {
      flushSync(() => dispatch(worldChanged(next)))
      window.scrollTo(0, 0)
    })
  }
}
