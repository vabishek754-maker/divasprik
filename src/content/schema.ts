import { z } from 'zod'

/**
 * Shape of everything the admin panel can save. The server validates against it
 * before writing, so a bad request can never break the site build.
 * Site code should import only the *types* from here, to keep Zod out of its bundle.
 */
const text = (max: number) => z.string().trim().max(max)
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and dashes').max(90)
const webUrl = z.string().max(400).regex(/^https?:\/\/[^\s<>"']+$/i, 'Web addresses must start with https://')
const imagePath = z.string().max(400).regex(/^\/uploads\/[a-z0-9][a-z0-9-]*\.(webp|jpg|png)$/, 'Upload an image first')
const image = z.object({ src: imagePath, alt: text(200) })
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a date')
const unique = (slugs: string[]) => new Set(slugs).size === slugs.length

export const portfolioItem = z.object({
  slug,
  title: text(120).min(1, 'Add a title'),
  category: text(60).min(1, 'Add a category'),
  url: z.union([z.literal(''), webUrl]),
  client: text(120),
  year: z.string().regex(/^(\d{4})?$/, 'Use a 4-digit year'),
  summary: text(320).min(1, 'Add a short summary'),
  overview: text(6000),
  highlights: z.array(text(200).min(1)).max(20),
  services: z.array(text(80).min(1)).max(12),
  technologies: z.array(text(60).min(1)).max(30),
  cover: image.nullable(),
  gallery: z.array(image).max(16),
  published: z.boolean(),
})

const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('p'), text: text(6000) }),
  z.object({ type: z.literal('h2'), text: text(200), id: text(120) }),
  z.object({ type: z.literal('h3'), text: text(200), id: text(120) }),
  z.object({ type: z.literal('quote'), text: text(2000) }),
  z.object({ type: z.literal('ul'), items: z.array(text(1000)).max(100) }),
  z.object({ type: z.literal('img'), src: imagePath, alt: text(200) }),
])

export const blogPost = z.object({
  slug,
  title: text(160).min(1, 'Add a title'),
  excerpt: text(320).min(1, 'Add a short summary'),
  category: text(60).min(1, 'Add a category'),
  date: isoDate,
  updated: isoDate.optional(),
  author: z.object({ name: text(80).min(1), role: text(80).optional() }).optional(),
  cover: imagePath.optional(),
  art: z.number().int().min(0).max(1000),
  featured: z.boolean().optional(),
  content: z.array(block).min(1, 'Write the article').max(600),
  published: z.boolean(),
})

export const collections = {
  portfolio: z.object({
    items: z.array(portfolioItem).max(200).refine((i) => unique(i.map((p) => p.slug)), 'Two projects use the same page address'),
  }),
  blogs: z.object({
    posts: z.array(blogPost).max(1000).refine((i) => unique(i.map((p) => p.slug)), 'Two articles use the same page address'),
  }),
  images: z.object({ overrides: z.record(z.string().regex(/^[a-z0-9-]{1,60}$/), image) }),
}

export type CollectionName = keyof typeof collections
export type PortfolioItem = z.infer<typeof portfolioItem>
export type AdminBlogPost = z.infer<typeof blogPost>
export type ImageRef = z.infer<typeof image>
export type CollectionData = { [K in CollectionName]: z.infer<(typeof collections)[K]> }
