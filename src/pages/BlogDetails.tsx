import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Check, Clock, Link2 } from 'lucide-react'
import { SEO } from '../seo/SEO'
import { articleLd, breadcrumbLd } from '../seo/structuredData'
import { formatDate, getPost, getRelatedPosts, getToc, readingTime } from '../services/blogService'
import type { Block } from '../data/blogs'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { CoverArt } from '../components/common/CoverArt'
import { LiquidBackground } from '../components/common/LiquidBackground'
import { RelatedArticles } from '../components/carousel/RelatedArticles'
import { TextReveal } from '../components/animations/TextReveal'
import { FinalCTA } from '../components/sections/shared/FinalCTA'
import { SITE_URL } from '../lib/constants'
import { scrollToTarget } from '../lib/animations'
import { HERO_DELAY } from '../lib/intro'
import NotFound from './NotFound'

function RenderBlock({ b }: { b: Block }) {
  switch (b.type) {
    case 'h2':
      return <h2 id={b.id}>{b.text}</h2>
    case 'h3':
      return <h3 id={b.id}>{b.text}</h3>
    case 'ul':
      return (
        <ul>
          {b.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )
    case 'quote':
      return <blockquote>{b.text}</blockquote>
    default:
      return <p>{b.text}</p>
  }
}

function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const u = encodeURIComponent(url)
  const tt = encodeURIComponent(title)
  const links = [
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: 'X', href: `https://twitter.com/intent/tweet?url=${u}&text=${tt}` },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: 'WhatsApp', href: `https://wa.me/?text=${tt}%20${u}` },
  ]
  return (
    <div>
      <p className="t-eyebrow mb-3">Share</p>
      <ul className="flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold text-ink/80 transition-colors hover:text-magenta"
              aria-label={`Share on ${l.label} (opens in a new tab)`}
            >
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(url)
                setCopied(true)
                window.setTimeout(() => setCopied(false), 2000)
              } catch {
                /* clipboard unavailable */
              }
            }}
            className="glass inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-ink/80 hover:text-magenta"
          >
            {copied ? <Check className="h-4 w-4 text-magenta" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
            {copied ? 'Copied' : 'Copy link'}
          </button>
        </li>
      </ul>
    </div>
  )
}

export default function BlogDetails() {
  const { slug = '' } = useParams()
  const post = getPost(slug)
  const [activeId, setActiveId] = useState('')

  const toc = post ? getToc(post) : []

  useEffect(() => {
    if (!toc.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id)
        })
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    toc.forEach((h) => {
      const el = document.getElementById(h.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [slug, toc.length]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!post) return <NotFound />

  const path = `/blogs/${post.slug}`
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blogs', path: '/blogs' },
    { name: post.title, path },
  ]
  const showToc = toc.length >= 3

  return (
    <>
      <SEO
        title={`${post.title} | Divasprik Blog`}
        description={post.excerpt}
        path={path}
        type="article"
        image={post.cover}
        publishedTime={post.date}
        noindex={post.sample}
        jsonLd={[breadcrumbLd(crumbs), articleLd(post)]}
      />

      <article>
        <header className="relative isolate overflow-hidden pt-32 pb-12 sm:pt-40">
          <LiquidBackground variant="soft" />
          <div className="container-x relative max-w-4xl">
            <Breadcrumbs items={crumbs} />
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted">
              <span className="bg-soft rounded-full px-3 py-1 font-semibold text-violet">{post.category}</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden /> {readingTime(post)} min read
              </span>
              {post.sample && <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-white uppercase">Sample</span>}
            </div>
            <TextReveal as="h1" trigger="load" delay={HERO_DELAY} text={post.title} className="t-h1 mt-6 !text-[clamp(2rem,1.3rem+3vw,3.8rem)]" />
            <p className="t-lead mt-6 max-w-2xl">{post.excerpt}</p>
            {post.author && (
              <p className="mt-6 text-sm">
                By <span className="font-semibold">{post.author.name}</span>
                {post.author.role && <span className="text-muted">, {post.author.role}</span>}
              </p>
            )}
          </div>
        </header>

        <div className="container-x max-w-6xl">
          <div className="glass overflow-hidden rounded-[var(--radius-5xl)] p-2.5">
            {post.cover ? (
              <img src={post.cover} alt="" className="aspect-[2/1] w-full rounded-[2.3rem] object-cover" />
            ) : (
              <CoverArt seed={post.art} className="aspect-[2/1] w-full rounded-[2.3rem]" />
            )}
          </div>
        </div>

        <div className={`container-x mt-14 grid max-w-6xl gap-12 ${showToc ? 'lg:grid-cols-[16rem_1fr]' : ''}`}>
          {showToc && (
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav aria-label="Table of contents" className="glass rounded-3xl p-6">
                <p className="t-eyebrow mb-4">On this page</p>
                <ol className="space-y-1 text-sm">
                  {toc.map((h) => (
                    <li key={h.id} className={h.type === 'h3' ? 'pl-4' : ''}>
                      <a
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault()
                          scrollToTarget(`#${h.id}`, -110)
                          history.replaceState(null, '', `#${h.id}`)
                        }}
                        className={`block rounded-lg px-2 py-1.5 transition-colors ${activeId === h.id ? 'bg-soft font-semibold text-violet' : 'text-muted hover:text-ink'}`}
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          )}

          <div className={showToc ? '' : 'mx-auto max-w-3xl'}>
            <div className="prose-article max-w-3xl">
              {post.content.map((b, i) => (
                <RenderBlock key={i} b={b} />
              ))}
            </div>
            <div className="mt-14 max-w-3xl border-t border-line pt-8">
              <ShareLinks url={`${SITE_URL}${path}`} title={post.title} />
            </div>
          </div>
        </div>
      </article>

      <section className="mt-20 py-12 sm:mt-28" aria-label="Related articles">
        <div className="container-x">
          <RelatedArticles posts={getRelatedPosts(post)} />
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
