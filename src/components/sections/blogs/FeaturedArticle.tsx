import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'
import type { BlogPost } from '../../../data/blogs'
import { CoverArt } from '../../common/CoverArt'
import { formatDate, readingTime } from '../../../services/blogService'

/** Large editorial card for the lead story. */
export function FeaturedArticle({ post }: { post: BlogPost }) {
  return (
    <article className="group ring-liquid glass relative grid overflow-hidden rounded-[var(--radius-5xl)] transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] lg:grid-cols-12">
      <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[28rem]">
        {post.cover ? (
          <img src={post.cover} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-liquid)] group-hover:scale-105" />
        ) : (
          <CoverArt seed={post.art} className="absolute inset-0 h-full w-full transition-transform duration-[1.4s] ease-[var(--ease-liquid)] group-hover:scale-105" />
        )}
        <span className="bg-brand absolute top-5 left-5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wider text-white uppercase">Featured</span>
        {post.sample && <span className="absolute top-5 right-5 rounded-full bg-ink/80 px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-white uppercase">Sample</span>}
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <span className="bg-soft rounded-full px-3 py-1 font-semibold text-violet">{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden /> {readingTime(post)} min
          </span>
        </div>
        <h2 className="mt-5 text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] leading-tight font-bold tracking-[-0.035em]">
          <Link to={`/blogs/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h2>
        <p className="mt-4 leading-relaxed text-muted">{post.excerpt}</p>
        <span className="mt-8 inline-flex items-center gap-2 font-semibold text-violet">
          Read More
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
        </span>
      </div>
    </article>
  )
}
