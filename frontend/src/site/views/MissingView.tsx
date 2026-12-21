import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Page, PageHeader } from '../PageHeader'

export function MissingView() {
  return (
    <Page>
      <PageHeader eyebrow="404" title="Nothing lives at this address.">
        <p>The link may be old, or mistyped. Everything on the site starts from the home page.</p>
      </PageHeader>
      <Button asChild size="lg" className="mt-10 h-12 rounded-full px-7 text-base">
        <Link to="/">Go to the home page</Link>
      </Button>
    </Page>
  )
}
