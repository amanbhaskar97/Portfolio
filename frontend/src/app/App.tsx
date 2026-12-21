import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'
import { ScrollRestoration } from 'react-router'
import { Site } from '@/site/Site'
import { muiTheme } from './muiTheme'
import { PageTitle } from './PageTitle'

export function App() {
  return (
    <StyledEngineProvider enableCssLayer>
      <ThemeProvider theme={muiTheme}>
        <PageTitle />
        <Site />
        <ScrollRestoration />
      </ThemeProvider>
    </StyledEngineProvider>
  )
}
