import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

/** Light is a book, dark is a code editor. */
export type World = 'book' | 'editor'

function initialWorld(): World {
  // index.html has already worked this out before first paint
  return document.documentElement.dataset.world === 'editor' ? 'editor' : 'book'
}

const themeSlice = createSlice({
  name: 'theme',
  initialState: () => ({ world: initialWorld() }),
  reducers: {
    worldChanged(state, action: PayloadAction<World>) {
      state.world = action.payload
    },
  },
})

export const { worldChanged } = themeSlice.actions
export default themeSlice.reducer
