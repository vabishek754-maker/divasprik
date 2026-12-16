import type { ReactNode } from 'react'

interface Props {
  items: ReactNode[]
  className?: string
  reverse?: boolean
}

/** Infinite CSS marquee. The content is duplicated once; the copy is hidden from assistive tech. Pauses on hover. */
export function Marquee({ items, className = '', reverse = false }: Props) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16">
      {items.map((it, i) => (
        <li key={i} className="flex shrink-0 items-center gap-10 sm:gap-16">
          {it}
          <span aria-hidden className="h-2 w-2 rotate-45 rounded-[2px] bg-brand opacity-70" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] ${className}`}>
      <div className={`flex w-max animate-marquee group-hover:[animation-play-state:paused] ${reverse ? '[animation-direction:reverse]' : ''}`}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
