import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'
import { ScrollRestoration } from 'react-router'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { getWorld } from '@/worlds/load'
import { useAppSelector } from './hooks'
import { muiThemes } from './muiTheme'
import { PageTitle } from './PageTitle'

export function App() {
  const world = useAppSelector((state) => state.theme.world)
  const World = getWorld(world)

  return (
    <StyledEngineProvider enableCssLayer>
      <ThemeProvider theme={muiThemes[world]}>
        <TooltipProvider>
          <PageTitle />
          {World && <World />}
          <Toaster theme={world === 'editor' ? 'dark' : 'light'} />
          <ScrollRestoration />
        </TooltipProvider>
      </ThemeProvider>
    </StyledEngineProvider>
  )
}
