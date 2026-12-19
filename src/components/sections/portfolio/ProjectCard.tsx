import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { PortfolioItem } from '../../../content/schema'
import { CoverArt } from '../../common/CoverArt'
import { BrowserFrame } from './BrowserFrame'

export function ProjectCard({ project: p }: { project: PortfolioItem }) {
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-4 transition-[box-shadow,border-color] duration-500 hover:border-magenta/40 hover:shadow-[var(--shadow-lift)] sm:p-5">
      {p.cover ? (
        <BrowserFrame src={p.cover.src} alt={p.cover.alt} url={p.url} />
      ) : (
        <CoverArt seed={p.title.length} className="aspect-[16/10] w-full rounded-[1.35rem]" />
      )}
      <div className="flex flex-1 flex-col px-3 pt-6 pb-3 sm:px-4">
        <p className="text-sm font-semibold text-magenta">{p.category}</p>
        <h3 className="mt-2 font-display text-[1.5rem] leading-snug font-semibold tracking-[-0.025em] text-ink">{p.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <Link
            to={`/portfolio/${p.slug}`}
            aria-label={`View project: ${p.title}`}
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-magenta px-5 text-sm font-semibold text-white transition-colors hover:bg-violet"
          >
            View project
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
          {p.url && (
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the ${p.title} website (opens in a new tab)`}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-ink/15 px-5 text-sm font-semibold text-ink transition-colors hover:border-magenta hover:text-magenta"
            >
              Visit website
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
