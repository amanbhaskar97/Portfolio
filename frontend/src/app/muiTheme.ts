import { createTheme } from '@mui/material/styles'

/** Mirrors the tokens in index.css; MUI needs real color values to derive its own. */
export const muiTheme = createTheme({
  shape: { borderRadius: 16 },
  transitions: { create: () => 'none' },
  palette: {
    mode: 'light',
    primary: { main: '#0f6b47' },
    background: { default: '#ffffff', paper: '#ffffff' },
    text: { primary: '#0b2a1f', secondary: '#4b5f56' },
  },
  typography: { fontFamily: 'var(--font-studio)' },
})
