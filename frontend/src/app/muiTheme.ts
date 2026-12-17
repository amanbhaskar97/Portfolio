import { createTheme } from '@mui/material/styles'
import type { World } from '@/features/theme/themeSlice'

const shared = { shape: { borderRadius: 2 }, transitions: { create: () => 'none' } }

/** Mirrors the tokens in index.css; MUI needs real color values to derive its own. */
export const muiThemes: Record<World, ReturnType<typeof createTheme>> = {
  book: createTheme({
    ...shared,
    palette: {
      mode: 'light',
      primary: { main: '#1f4d4a' },
      background: { default: '#f3dfa2', paper: '#f3dfa2' },
      text: { primary: '#2a2118', secondary: '#5a4626' },
    },
    typography: { fontFamily: 'var(--font-book)' },
  }),
  editor: createTheme({
    ...shared,
    palette: {
      mode: 'dark',
      primary: { main: '#0078d4' },
      background: { default: '#1f1f1f', paper: '#181818' },
      text: { primary: '#cccccc', secondary: '#9d9d9d' },
    },
    typography: { fontFamily: 'var(--font-ui)', fontSize: 13 },
  }),
}
