import { content } from '../content/live'
import { SHOW_SAMPLE_CONTENT } from '../lib/constants'

/**
 * Blog content model. It is structured so a headless CMS (Sanity, Contentful,
 * Strapi, WordPress REST and others) can be mapped straight onto `BlogPost`.
 * See `src/services/blogService.ts`, the only place pages read posts from.
 *
 * Articles are written in the admin panel (/admin) and saved in MySQL.
 */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id: string }
  | { type: 'h3'; text: string; id: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'img'; src: string; alt: string }

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  /** ISO date, e.g. 2026-11-04 */
  date: string
  updated?: string
  /** Fill this only when the author is verified. */
  author?: { name: string; role?: string }
  cover?: string
  /** Seed for the generated cover art. Used when `cover` is absent. */
  art: number
  featured?: boolean
  content: Block[]
  sample?: boolean
}

const publishedPosts: BlogPost[] = [...content.posts]

/** Example articles that preview the editorial layout. Hidden in production by default. */
const samplePosts: BlogPost[] = [
  {
    slug: 'sample-applying-ai-to-real-business-problems',
    title: 'Sample article: Applying AI to real business problems',
    excerpt:
      'A placeholder article that previews the blog layout: featured card, table of contents, related articles and sharing.',
    category: 'Artificial Intelligence',
    date: '2026-11-18',
    art: 1,
    featured: true,
    sample: true,
    content: [
      { type: 'p', text: 'This is sample content. It previews how long-form articles render on the Divasprik blog. Replace it with an approved article before you publish.' },
      { type: 'h2', id: 'start-with-the-problem', text: 'Start with the problem, not the model' },
      { type: 'p', text: 'Articles are stored as structured blocks (paragraphs, headings, lists and quotes), so they can come from a CMS without changing any page component.' },
      { type: 'ul', items: ['Headings feed the table of contents automatically', 'Lists and quotes use the brand styling', 'Reading time is calculated from the content'] },
      { type: 'h2', id: 'from-prototype-to-production', text: 'From prototype to production' },
      { type: 'p', text: 'Each heading gets an anchor so readers can jump straight to a section from the table of contents.' },
      { type: 'quote', text: 'Technology should unlock possibilities and simplify complexity.' },
      { type: 'h3', id: 'measuring-impact', text: 'Measuring impact' },
      { type: 'p', text: 'Related articles are chosen by category first, then by recency.' },
      { type: 'h2', id: 'next-steps', text: 'Next steps' },
      { type: 'p', text: 'Breadcrumbs, Article JSON-LD, Open Graph tags and canonical URLs are generated for every post.' },
    ],
  },
  {
    slug: 'sample-intelligent-workflow-automation',
    title: 'Sample article: Where intelligent automation pays off first',
    excerpt: 'Placeholder excerpt that shows how a short summary appears on blog cards.',
    category: 'Automation',
    date: '2026-10-30',
    art: 2,
    sample: true,
    content: [
      { type: 'p', text: 'Sample content for layout preview.' },
      { type: 'h2', id: 'section-one', text: 'Section one' },
      { type: 'p', text: 'Sample paragraph.' },
    ],
  },
  {
    slug: 'sample-cloud-modernisation-checklist',
    title: 'Sample article: A cloud modernisation checklist',
    excerpt: 'Placeholder excerpt that shows how a short summary appears on blog cards.',
    category: 'Cloud',
    date: '2026-10-12',
    art: 3,
    sample: true,
    content: [{ type: 'p', text: 'Sample content for layout preview.' }],
  },
  {
    slug: 'sample-custom-software-vs-off-the-shelf',
    title: 'Sample article: Custom software or off-the-shelf?',
    excerpt: 'Placeholder excerpt that shows how a short summary appears on blog cards.',
    category: 'Enterprise Software',
    date: '2026-09-21',
    art: 4,
    sample: true,
    content: [{ type: 'p', text: 'Sample content for layout preview.' }],
  },
  {
    slug: 'sample-document-intelligence',
    title: 'Sample article: Document intelligence explained',
    excerpt: 'Placeholder excerpt that shows how a short summary appears on blog cards.',
    category: 'Artificial Intelligence',
    date: '2026-09-02',
    art: 5,
    sample: true,
    content: [{ type: 'p', text: 'Sample content for layout preview.' }],
  },
  {
    slug: 'sample-ai-readiness',
    title: 'Sample article: Is your data AI-ready?',
    excerpt: 'Placeholder excerpt that shows how a short summary appears on blog cards.',
    category: 'Data',
    date: '2026-08-14',
    art: 6,
    sample: true,
    content: [{ type: 'p', text: 'Sample content for layout preview.' }],
  },
  {
    slug: 'sample-devops-for-ai',
    title: 'Sample article: DevOps practices for AI systems',
    excerpt: 'Placeholder excerpt that shows how a short summary appears on blog cards.',
    category: 'Cloud',
    date: '2026-07-28',
    art: 7,
    sample: true,
    content: [{ type: 'p', text: 'Sample content for layout preview.' }],
  },
]

export const allPosts: BlogPost[] = (SHOW_SAMPLE_CONTENT ? [...publishedPosts, ...samplePosts] : publishedPosts).sort(
  (a, b) => b.date.localeCompare(a.date),
)
