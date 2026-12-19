import { allPosts, type BlogPost, type Block } from '../data/blogs'

/**
 * The single access layer for blog content. To move to a CMS, replace these
 * functions with API calls that return the same `BlogPost` shape.
 */
export const getPosts = (): BlogPost[] => allPosts

export const getPost = (slug: string): BlogPost | undefined => allPosts.find((p) => p.slug === slug)

export const getFeaturedPosts = (): BlogPost[] => {
  const featured = allPosts.filter((p) => p.featured)
  return featured.length ? featured : allPosts.slice(0, 3)
}

export const getCategories = (): string[] => Array.from(new Set(allPosts.map((p) => p.category))).sort()

export const getRelatedPosts = (post: BlogPost, limit = 6): BlogPost[] => {
  const others = allPosts.filter((p) => p.slug !== post.slug)
  const same = others.filter((p) => p.category === post.category)
  const rest = others.filter((p) => p.category !== post.category)
  return [...same, ...rest].slice(0, limit)
}

const blockText = (b: Block) => (b.type === 'ul' ? b.items.join(' ') : b.type === 'img' ? '' : b.text)

export const readingTime = (post: BlogPost): number => {
  const words = post.content.map(blockText).join(' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 225))
}

export const getToc = (post: BlogPost) =>
  post.content.filter((b): b is Extract<Block, { type: 'h2' | 'h3' }> => b.type === 'h2' || b.type === 'h3')

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
