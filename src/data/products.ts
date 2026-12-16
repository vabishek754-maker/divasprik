import { SHOW_SAMPLE_CONTENT } from '../lib/constants'

/**
 * Product catalogue.
 *
 * The current divasprik.com has no products, so `publishedProducts` is empty.
 * The Products page then shows the solution lines and a "products in development" state.
 * To launch a product, add it to `publishedProducts`. Cards, filters, the carousel,
 * detail pages (/products/:slug), the sitemap and JSON-LD all pick it up automatically.
 */
export const productCategories = [
  'AI Solutions',
  'Enterprise Applications',
  'Automation',
  'Business Intelligence',
  'Digital Platforms',
] as const
export type ProductCategory = (typeof productCategories)[number]

export interface Product {
  slug: string
  name: string
  category: ProductCategory
  tagline: string
  description: string
  capabilities: string[]
  problem: string
  features: { title: string; body: string }[]
  benefits: string[]
  /** Fill this only with verified technical facts. */
  technical?: string[]
  screenshots?: { src: string; alt: string }[]
  /** Seed for the generated illustration. Used when no image is provided. */
  art: number
  image?: string
  /** true = example data, visible only when VITE_SHOW_SAMPLE_CONTENT=true */
  sample?: boolean
}

const publishedProducts: Product[] = []

/** Layout preview only. These are not real Divasprik products. */
const sampleProducts: Product[] = [
  {
    slug: 'sample-intelligent-document-suite',
    name: 'Sample: Document Intelligence Suite',
    category: 'AI Solutions',
    tagline: 'Example product card',
    description: 'Placeholder that shows how an AI product appears in the catalogue. Replace it with an approved product.',
    capabilities: ['Capability one', 'Capability two', 'Capability three'],
    problem: 'Describe the business problem the product solves.',
    features: [
      { title: 'Feature title', body: 'Short, verified description of the feature.' },
      { title: 'Feature title', body: 'Short, verified description of the feature.' },
      { title: 'Feature title', body: 'Short, verified description of the feature.' },
    ],
    benefits: ['Verified benefit', 'Verified benefit', 'Verified benefit'],
    art: 1,
    sample: true,
  },
  {
    slug: 'sample-workflow-orchestrator',
    name: 'Sample: Workflow Orchestrator',
    category: 'Automation',
    tagline: 'Example product card',
    description: 'Placeholder that shows how an automation product appears. Replace it with an approved product.',
    capabilities: ['Capability one', 'Capability two', 'Capability three'],
    problem: 'Describe the business problem the product solves.',
    features: [
      { title: 'Feature title', body: 'Short, verified description of the feature.' },
      { title: 'Feature title', body: 'Short, verified description of the feature.' },
    ],
    benefits: ['Verified benefit', 'Verified benefit'],
    art: 2,
    sample: true,
  },
  {
    slug: 'sample-insights-hub',
    name: 'Sample: Insights Hub',
    category: 'Business Intelligence',
    tagline: 'Example product card',
    description: 'Placeholder that shows how a BI product appears. Replace it with an approved product.',
    capabilities: ['Capability one', 'Capability two'],
    problem: 'Describe the business problem the product solves.',
    features: [{ title: 'Feature title', body: 'Short, verified description of the feature.' }],
    benefits: ['Verified benefit'],
    art: 3,
    sample: true,
  },
  {
    slug: 'sample-enterprise-portal',
    name: 'Sample: Enterprise Portal',
    category: 'Enterprise Applications',
    tagline: 'Example product card',
    description: 'Placeholder that shows how an enterprise application appears. Replace it with an approved product.',
    capabilities: ['Capability one', 'Capability two'],
    problem: 'Describe the business problem the product solves.',
    features: [{ title: 'Feature title', body: 'Short, verified description of the feature.' }],
    benefits: ['Verified benefit'],
    art: 4,
    sample: true,
  },
]

export const products: Product[] = SHOW_SAMPLE_CONTENT ? [...publishedProducts, ...sampleProducts] : publishedProducts

/** The categories that have at least one product. Only these are shown as filters. */
export const activeProductCategories = productCategories.filter((c) => products.some((p) => p.category === c))

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
