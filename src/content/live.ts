import type { AdminBlogPost, ImageRef, PortfolioItem } from './schema'
import portfolioJson from './portfolio.json'
import blogsJson from './blogs.json'
import imagesJson from './images.json'

interface SiteContent {
  projects: PortfolioItem[]
  posts: AdminBlogPost[]
  images: Partial<Record<string, ImageRef>>
}

/** Starts as the content that came with the project, so the site still works if the database is down. */
export let content: SiteContent = {
  projects: (portfolioJson.items as PortfolioItem[]).filter((p) => p.published),
  posts: (blogsJson.posts as AdminBlogPost[]).filter((p) => p.published),
  images: imagesJson.overrides,
}

/** Gets the current content from MySQL. Runs before the app's modules load, so they can use `content` directly. */
export async function loadContent() {
  try {
    const res = await fetch('/api/content', { signal: AbortSignal.timeout(4000) })
    if (!res.ok) throw new Error(`status ${res.status}`)
    content = (await res.json()) as SiteContent
  } catch (e) {
    console.warn('Showing the built-in content, because the database could not be read:', e)
  }
}
