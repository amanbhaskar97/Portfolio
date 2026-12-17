import { beforeEach, expect, test } from 'vitest'
import { createStore } from '@/app/store'
import { worldChanged } from '@/features/theme/themeSlice'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.dataset.world = 'book'
})

test('starts from the world index.html chose', () => {
  document.documentElement.dataset.world = 'editor'
  expect(createStore().getState().theme.world).toBe('editor')
})

test('changing world updates the page and is remembered', () => {
  const store = createStore()
  store.dispatch(worldChanged('editor'))
  expect(document.documentElement.dataset.world).toBe('editor')
  expect(localStorage.getItem('world')).toBe('editor')
})
