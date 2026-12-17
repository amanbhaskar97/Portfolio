import { cn } from 'cn'
import { highlight } from '@/lib/highlight'

export function CodePane({ code, label, className }: { code: string; label: string; className?: string }) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn('overflow-auto py-4 font-code text-[0.8125rem] leading-[1.7]', className)}
    >
      <pre className="font-[inherit]">
        {highlight(code).map((line, index) => (
          <div key={index} className="code-line">
            <span aria-hidden="true">{index + 1}</span>
            <code className="pr-4 font-[inherit] break-words whitespace-pre-wrap">
              {line.map(({ text, kind }, position) => (
                <span key={position} className={`tok-${kind}`}>
                  {text}
                </span>
              ))}
              {line.length === 0 && '\n'}
            </code>
          </div>
        ))}
      </pre>
    </div>
  )
}
