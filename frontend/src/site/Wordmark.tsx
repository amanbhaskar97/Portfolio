import { Check } from 'lucide-react'

/**
 * The first name set huge and cut off by the footer, ending in a lime ball.
 * Sized from the container, so long and short names both fill the width.
 */
export function Wordmark({ name, caption }: { name: string; caption: string }) {
  const first = name.split(' ')[0].toLowerCase()
  const fontSize = `min(26rem, calc(94cqi / (${first.length} * 0.6 + 0.95)))`

  return (
    <div className="overflow-hidden [container-type:inline-size]" aria-hidden="true">
      <p
        className="mb-[-0.2em] pt-[0.3em] pl-[0.06em] leading-[0.8] font-bold tracking-[-0.065em] whitespace-nowrap text-forest select-none"
        style={{ fontSize }}
      >
        {first}
        <span className="studio-ball ml-[0.05em] inline-block size-[0.74em] align-[-0.16em]">
          <span className="absolute top-[4%] right-[4%] grid size-[0.15em] place-items-center rounded-full bg-lime ring-[0.018em] ring-white">
            <Check className="size-[60%] text-forest" strokeWidth={3} />
          </span>
          <span className="absolute bottom-[110%] left-1/2 -translate-x-1/2 text-[max(0.8rem,0.045em)] leading-tight font-medium tracking-normal whitespace-nowrap text-ink">
            <strong className="font-semibold">Available</strong> <span className="text-muted-foreground">{caption}</span>
          </span>
        </span>
      </p>
    </div>
  )
}
