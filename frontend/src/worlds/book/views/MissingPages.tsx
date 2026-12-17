import { BookLink } from '../BookLink'
import { Spread } from '../Spread'

export function MissingPages() {
  return (
    <Spread
      left={<h1 className="book-title text-[clamp(2rem,12vw,3rem)] lg:text-7xl">This page is missing</h1>}
      right={
        <p className="text-lg">
          Nothing is printed at this address. The{' '}
          <BookLink to="/" className="ink-link">
            contents page
          </BookLink>{' '}
          lists everything in the book.
        </p>
      }
    />
  )
}
