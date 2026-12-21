import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

/** Moves keyboard and screen reader users to the new page, but not on first load. */
export function useFocusOnNavigate() {
  const { pathname } = useLocation()
  const ref = useRef<HTMLElement>(null)
  const shownPath = useRef(pathname)

  useEffect(() => {
    if (shownPath.current === pathname) return
    shownPath.current = pathname
    ref.current?.focus({ preventScroll: true })
  }, [pathname])

  return ref
}
