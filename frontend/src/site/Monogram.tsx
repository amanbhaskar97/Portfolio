/** First name in lowercase, with a lime dot. Decorative: give its link a label. */
export function Monogram({ name }: { name: string }) {
  const first = name.split(' ')[0].toLowerCase()
  return (
    <span className="flex items-baseline text-[1.6rem] leading-none font-bold tracking-[-0.05em] text-leaf" aria-hidden="true">
      {first}
      <span className="ml-0.5 inline-block size-[0.32em] rounded-full bg-lime ring-2 ring-leaf" />
    </span>
  )
}
