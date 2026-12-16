import { COMPANY, SITE_URL } from '../lib/constants'
import type { BlogPost } from '../data/blogs'
import type { Product } from '../data/products'

export type JsonLd = Record<string, unknown>

const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`)

export const organizationLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: COMPANY.name,
  slogan: COMPANY.tagline,
  url: SITE_URL,
  logo: abs('/logo.png'),
  email: COMPANY.email,
  telephone: COMPANY.phoneHref.replace('tel:', ''),
  address: {
    '@type': 'PostalAddress',
    addressLocality: COMPANY.location.city,
    addressRegion: COMPANY.location.region,
    addressCountry: COMPANY.location.countryCode,
  },
  areaServed: 'Worldwide',
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: COMPANY.email,
      telephone: COMPANY.phoneHref.replace('tel:', ''),
      availableLanguage: ['English'],
    },
  ],
  ...(COMPANY.social.length ? { sameAs: COMPANY.social.map((s) => s.href) } : {}),
})

export const websiteLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: COMPANY.name,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en',
})

export const breadcrumbLd = (items: { name: string; path: string }[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
})

export const articleLd = (post: BlogPost): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.excerpt,
  datePublished: post.date,
  dateModified: post.updated || post.date,
  mainEntityOfPage: abs(`/blogs/${post.slug}`),
  image: abs(post.cover || '/og-image.jpg'),
  author: post.author
    ? { '@type': 'Person', name: post.author.name }
    : { '@type': 'Organization', name: COMPANY.name, url: SITE_URL },
  publisher: { '@id': `${SITE_URL}/#organization` },
  articleSection: post.category,
})

/** Product schema with no offers, ratings or reviews. Those would need verified data. */
export const productLd = (product: Product): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: product.name,
  description: product.description,
  applicationCategory: 'BusinessApplication',
  url: abs(`/products/${product.slug}`),
  ...(product.image ? { image: abs(product.image) } : {}),
  publisher: { '@id': `${SITE_URL}/#organization` },
})

export const serviceListLd = (services: { title: string; summary: string }[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: services.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.title,
      description: s.summary,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'Worldwide',
    },
  })),
})
