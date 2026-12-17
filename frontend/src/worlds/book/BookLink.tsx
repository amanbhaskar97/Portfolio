import { Link, type LinkProps } from 'react-router'
import { useBook } from './useBook'

/** A normal link that turns the page. Opening in a new tab still works. */
export function BookLink({ to, onClick, ...props }: Omit<LinkProps, 'to'> & { to: string }) {
  const { turnTo } = useBook()
  return (
    <Link
      to={to}
      onClick={(event) => {
        onClick?.(event)
        const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
        if (event.defaultPrevented || event.button !== 0 || modified) return
        event.preventDefault()
        turnTo(to)
      }}
      {...props}
    />
  )
}
