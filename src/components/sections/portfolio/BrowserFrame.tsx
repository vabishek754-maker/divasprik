import { siteName } from '../../../data/portfolio'

interface Props {
  src: string
  alt: string
  url?: string
  eager?: boolean
  className?: string
}

/** A website screenshot in a plain browser window, always 16:10 and aligned to the top of the page. */
export function BrowserFrame({ src, alt, url, eager, className = '' }: Props) {
  return (
    <div className={`overflow-hidden rounded-[1.35rem] border border-line bg-white ${className}`}>
      <div aria-hidden className="flex h-9 items-center gap-1.5 border-b border-line bg-lavender px-4">
        <span className="h-2 w-2 rounded-full bg-magenta" />
        <span className="h-2 w-2 rounded-full bg-orchid" />
        <span className="h-2 w-2 rounded-full bg-violet" />
        {url && <span className="ml-3 truncate text-xs font-medium text-muted">{siteName(url)}</span>}
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-liquid)] group-hover:scale-[1.03]"
        />
      </div>
    </div>
  )
}
