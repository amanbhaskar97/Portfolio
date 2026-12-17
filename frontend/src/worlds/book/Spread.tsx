import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { BookLink } from './BookLink'
import { useBook } from './useBook'

/** Two facing pages. On small screens they stack into one long page. */
export function Spread({ left, right }: { left: ReactNode; right: ReactNode }) {
  const { current, previous, next } = useBook()

  return (
    <div className="grid lg:grid-cols-2">
      <section className="leaf leaf-left">
        <div className="flex flex-1 flex-col">{left}</div>
        <footer className="mt-8 hidden min-h-10 items-center justify-between text-sm lg:flex">
          <span>{current?.page}</span>
          {previous && (
            <BookLink to={previous.path} className="ink-link flex items-center gap-1 py-2">
              <ChevronLeft className="size-4" aria-hidden="true" />
              Back to {previous.title}
            </BookLink>
          )}
        </footer>
      </section>
      <section className="leaf leaf-right">
        <div className="flex flex-1 flex-col">{right}</div>
        <footer className="mt-8 flex min-h-10 items-center justify-between text-sm">
          {next ? (
            <BookLink to={next.path} className="ink-link flex items-center gap-1 py-2">
              Turn to {next.title}
              <ChevronRight className="size-4" aria-hidden="true" />
            </BookLink>
          ) : (
            <BookLink to="/" className="ink-link py-2">
              Return to the contents
            </BookLink>
          )}
          <span className="hidden lg:inline">{current && current.page + 1}</span>
        </footer>
      </section>
    </div>
  )
}
