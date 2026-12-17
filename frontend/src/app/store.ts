import { configureStore } from '@reduxjs/toolkit'
import theme from '@/features/theme/themeSlice'
import editor from '@/worlds/editor/editorSlice'

export function createStore() {
  const store = configureStore({ reducer: { theme, editor } })

  let world = store.getState().theme.world
  store.subscribe(() => {
    const next = store.getState().theme.world
    if (next === world) return
    world = next
    document.documentElement.dataset.world = next
    try {
      localStorage.setItem('world', next)
    } catch {
      // Storage can be blocked; the choice then lasts until the page is closed
    }
  })

  return store
}

export type RootState = ReturnType<ReturnType<typeof createStore>['getState']>
export type AppDispatch = ReturnType<typeof createStore>['dispatch']
