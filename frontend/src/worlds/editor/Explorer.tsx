import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView'
import { TreeItem } from '@mui/x-tree-view/TreeItem'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useProjects } from '@/api/queries'
import { FileIcon } from './FileIcon'
import { listFiles, type EditorFile } from './files'

export function Explorer({ onOpen }: { onOpen?: () => void }) {
  const files = listFiles(useProjects())
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [expanded, setExpanded] = useState(['/projects'])

  const item = (file: EditorFile) => (
    <TreeItem
      key={file.path}
      itemId={file.path}
      label={
        <span className="flex items-center gap-2">
          <FileIcon logo={file.logo} />
          <span className="truncate">{file.name}</span>
        </span>
      }
    >
      {file.path === '/projects' ? files.filter(({ folder }) => folder === 'projects').map(item) : null}
    </TreeItem>
  )

  return (
    <nav aria-label="Pages" className="h-full overflow-y-auto bg-chrome py-2 text-sm">
      <h2 className="px-5 py-1.5 text-xs text-muted-foreground">Explorer</h2>
      <SimpleTreeView
        aria-label="Files"
        selectedItems={files.some(({ path }) => path === pathname) ? pathname : null}
        expandedItems={expanded}
        onExpandedItemsChange={(_, items) => setExpanded(items)}
        onItemClick={(_, path) => {
          void navigate(path)
          onOpen?.()
        }}
        onKeyDown={(event) => {
          // The tree moves focus itself; Enter should open a file as a click does
          if (event.key !== 'Enter' || !(event.target instanceof HTMLElement)) return
          event.target.closest('[role="treeitem"]')?.querySelector<HTMLElement>('.MuiTreeItem-content')?.click()
        }}
        sx={{
          '& .MuiTreeItem-content': { borderRadius: 0, py: '3px', gap: '4px', '@media (pointer: coarse)': { py: '9px' } },
          '& .MuiTreeItem-label': { fontSize: '0.8125rem', fontFamily: 'inherit' },
        }}
      >
        {files.filter(({ folder }) => !folder).map(item)}
      </SimpleTreeView>
    </nav>
  )
}
