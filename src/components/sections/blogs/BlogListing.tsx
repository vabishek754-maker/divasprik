import { useDeferredValue, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import type { BlogPost } from '../../../data/blogs'
import { BlogCard } from '../../cards/BlogCard'
import { EASE_LIQUID } from '../../../lib/animations'

const PAGE = 6

/** Search, category filters and Load More. Filter state lives in the URL, so it can be shared. */
export function BlogListing({ posts, categories }: { posts: BlogPost[]; categories: string[] }) {
  const [params, setParams] = useSearchParams()
  const cat = params.get('category') || 'All'
  const [query, setQuery] = useState(params.get('q') || '')
  const q = useDeferredValue(query.trim().toLowerCase())
  const [visible, setVisible] = useState(PAGE)

  const filtered = useMemo(
    () =>
      posts.filter(
        (p) =>
          (cat === 'All' || p.category === cat) &&
          (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)),
      ),
    [posts, cat, q],
  )

  const setCat = (c: string) => {
    const next = new URLSearchParams(params)
    if (c === 'All') next.delete('category')
    else next.set('category', c)
    setParams(next, { replace: true, preventScrollReset: true })
    setVisible(PAGE)
  }

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:px-0">
          {['All', ...categories].map((c) => {
            const on = c === cat
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => setCat(c)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${on ? 'text-white' : 'glass text-ink/75 hover:text-ink'}`}
              >
                {on && <motion.span layoutId="blog-filter" className="bg-brand absolute inset-0 rounded-full" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="relative">{c}</span>
              </button>
            )
          })}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-4 z-10 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setVisible(PAGE)
            }}
            placeholder="Search insights…"
            className="glass h-12 w-full rounded-full pr-10 pl-11 text-sm outline-none placeholder:text-muted focus:ring-2 focus:ring-magenta/40"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-muted hover:text-ink">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'article' : 'articles'} found
      </p>

      {filtered.length ? (
        <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.slice(0, visible).map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: EASE_LIQUID }}
              >
                <BlogCard post={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="glass mt-10 rounded-[var(--radius-4xl)] p-10 text-center">
          <p className="text-lg font-semibold">No articles match your search.</p>
          <p className="mt-1 text-muted">Try another keyword or category.</p>
        </div>
      )}

      {visible < filtered.length && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE)}
            className="glass inline-flex h-12 items-center rounded-full px-7 text-sm font-semibold text-violet transition-shadow hover:shadow-[var(--shadow-glow)]"
          >
            Load more articles ({filtered.length - visible} remaining)
          </button>
        </div>
      )}
    </div>
  )
}
