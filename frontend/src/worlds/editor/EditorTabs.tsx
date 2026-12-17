import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import { X } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useProjects } from '@/api/queries'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { tabClosed, tabOpened } from './editorSlice'
import { FileIcon } from './FileIcon'
import { listFiles } from './files'

export function EditorTabs() {
  const files = listFiles(useProjects())
  const openPaths = useAppSelector((state) => state.editor.tabs)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isFile = files.some(({ path }) => path === pathname)

  useEffect(() => {
    if (isFile) dispatch(tabOpened(pathname))
  }, [dispatch, isFile, pathname])

  // The current page counts as open before the effect above has run
  const tabs = files.filter(({ path }) => openPaths.includes(path) || path === pathname)
  const canClose = tabs.length > 1

  function close(path: string) {
    if (!canClose) return
    if (path === pathname) {
      const index = tabs.findIndex((tab) => tab.path === path)
      void navigate((tabs[index + 1] ?? tabs[index - 1]).path)
    }
    dispatch(tabClosed(path))
  }

  return (
    <Tabs
      value={isFile ? pathname : false}
      onChange={(_, path: string) => void navigate(path)}
      variant="scrollable"
      scrollButtons={false}
      aria-label="Open files"
      className="border-b bg-chrome"
      sx={{ minHeight: '2.25rem', '& .MuiTabs-indicator': { top: 0, height: '2px' } }}
    >
      {tabs.map((file) => (
        <Tab
          key={file.path}
          value={file.path}
          component="div"
          disableRipple
          aria-keyshortcuts="Delete"
          onKeyDown={(event: React.KeyboardEvent) => {
            if (event.key === 'Delete') close(file.path)
          }}
          className="group"
          sx={{
            minHeight: '2.25rem',
            py: 0,
            px: 1.5,
            textTransform: 'none',
            fontSize: '0.8125rem',
            fontWeight: 400,
            borderRight: '1px solid #2b2b2b',
            '&.Mui-selected': { color: '#fff', bgcolor: '#1f1f1f' },
          }}
          label={
            <span className="flex items-center gap-2">
              <FileIcon logo={file.logo} />
              {file.name}
              {canClose && (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={`Close ${file.name}`}
                  className="rounded-sm p-0.5 opacity-60 hover:bg-white/10 hover:opacity-100"
                  onClick={(event) => {
                    event.stopPropagation()
                    close(file.path)
                  }}
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </span>
          }
        />
      ))}
    </Tabs>
  )
}
