import { useEffect } from 'react'
import { SITE_URL } from '../lib/constants'
import type { JsonLd } from './structuredData'

interface SEOProps {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: JsonLd[]
  publishedTime?: string
}

/**
 * Route-aware head management. It uses React 19's native hoisting of
 * <title>/<meta>/<link>, so no helmet library is needed. Static HTML for each
 * route is prerendered at build time with the same values (scripts/postbuild.mjs).
 */
export function SEO({ title, description, path, image = '/og-image.jpg', type = 'website', noindex, jsonLd = [], publishedTime }: SEOProps) {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`
  const img = image.startsWith('http') ? image : `${SITE_URL}${image}`

  // Remove the static tags that the prerendered HTML ships with, so there is
  // only one canonical and one set of OG tags once React has hydrated the head.
  useEffect(() => {
    document.querySelectorAll('head [data-prerender]').forEach((n) => n.remove())
  }, [])

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Divasprik" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:image:alt" content="Divasprik: AI enterprise solutions" />
      <meta property="og:locale" content="en_IN" />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      ))}
    </>
  )
}
