import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

const editorSlice = createSlice({
  name: 'editor',
  initialState: { tabs: ['/'] as string[], explorerOpen: true, drawerOpen: false, paletteOpen: false },
  reducers: {
    tabOpened(state, action: PayloadAction<string>) {
      if (!state.tabs.includes(action.payload)) state.tabs.push(action.payload)
    },
    tabClosed(state, action: PayloadAction<string>) {
      state.tabs = state.tabs.filter((path) => path !== action.payload)
    },
    explorerToggled(state) {
      state.explorerOpen = !state.explorerOpen
    },
    drawerSet(state, action: PayloadAction<boolean>) {
      state.drawerOpen = action.payload
    },
    paletteSet(state, action: PayloadAction<boolean>) {
      state.paletteOpen = action.payload
    },
  },
})

export const { tabOpened, tabClosed, explorerToggled, drawerSet, paletteSet } = editorSlice.actions
export default editorSlice.reducer
