import { Link, useLocation } from 'react-router'
import { PreviewTitle } from '../SplitView'

export function MissingFile() {
  const { pathname } = useLocation()
  return (
    <div className="px-5 py-10 sm:px-12">
      <PreviewTitle>File not found</PreviewTitle>
      <p className="mt-4">
        There is nothing at <code className="font-code text-[#ce9178]">{pathname}</code>. Press Ctrl K to search, or{' '}
        <Link to="/" className="editor-link">
          go to the home page
        </Link>
        .
      </p>
    </div>
  )
}
