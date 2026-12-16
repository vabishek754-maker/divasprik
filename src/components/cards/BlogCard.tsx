import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'
import type { BlogPost } from '../../data/blogs'
import { CoverArt } from '../common/CoverArt'
import { formatDate, readingTime } from '../../services/blogService'

export function BlogCard({ post, headingLevel = 'h3' }: { post: BlogPost; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <article className="group/blog ring-liquid glass relative flex h-full flex-col overflow-hidden rounded-[var(--radius-4xl)] transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        {post.cover ? (
          <img src={post.cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-liquid)] group-hover/blog:scale-105" />
        ) : (
          <CoverArt seed={post.art} className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-liquid)] group-hover/blog:scale-105" />
        )}
        <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold text-violet">{post.category}</span>
        {post.sample && <span className="absolute top-4 right-4 rounded-full bg-ink/80 px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-white uppercase">Sample</span>}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-3 text-xs font-medium text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden className="h-1 w-1 rounded-full bg-magenta/60" />
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden /> {readingTime(post)} min read
          </span>
        </div>
        <H className="mt-3 text-[1.2rem] leading-snug font-bold tracking-[-0.02em]">
          <Link to={`/blogs/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </H>
        <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-violet">
          Read Article
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover/blog:rotate-45" aria-hidden />
        </span>
      </div>
    </article>
  )
}
