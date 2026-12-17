import type { ReactNode } from 'react'
import { CodePane } from './CodePane'

/** Code beside its readable preview. Small screens show the preview only. */
export function SplitView({ code, label, children }: { code: string; label: string; children: ReactNode }) {
  return (
    <div className="grid h-full lg:grid-cols-[minmax(0,9fr)_minmax(0,11fr)]">
      <CodePane code={code} label={label} className="hidden border-r lg:block" />
      <Preview>{children}</Preview>
    </div>
  )
}

export function Preview({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-y-auto">
      <div className="max-w-[46rem] px-5 py-8 sm:px-10 sm:py-10">{children}</div>
    </div>
  )
}

export function PreviewTitle({ children }: { children: ReactNode }) {
  return <h1 className="text-4xl leading-tight font-semibold tracking-tight text-balance text-white">{children}</h1>
}

export function PreviewHeading({ children }: { children: ReactNode }) {
  return <h2 className="mt-8 mb-2 border-b pb-1.5 text-xl font-semibold text-white">{children}</h2>
}
