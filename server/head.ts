/** The <head> tags of a page, for search engines and link previews that do not run JavaScript. */
export interface PageHead {
  path: string
  title: string
  description: string
  image?: string
  type?: string
  noindex?: boolean
}

export const esc = (s: unknown) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Puts a page's tags between the markers in index.html. `orgLd` is the organization's JSON-LD script tag. */
export function withHead(template: string, r: PageHead, siteUrl: string, orgLd: string) {
  const abs = (p: string) => (p.startsWith('http') ? p : `${siteUrl}${p}`)
  const url = abs(r.path)
  const img = abs(r.image || '/og-image.jpg')
  const tags = [
    `<title data-prerender>${esc(r.title)}</title>`,
    `<meta data-prerender name="description" content="${esc(r.description)}" />`,
    `<link data-prerender rel="canonical" href="${esc(url)}" />`,
    r.noindex ? `<meta data-prerender name="robots" content="noindex, follow" />` : '',
    `<meta data-prerender property="og:type" content="${r.type || 'website'}" />`,
    `<meta data-prerender property="og:site_name" content="Divasprik" />`,
    `<meta data-prerender property="og:title" content="${esc(r.title)}" />`,
    `<meta data-prerender property="og:description" content="${esc(r.description)}" />`,
    `<meta data-prerender property="og:url" content="${esc(url)}" />`,
    `<meta data-prerender property="og:image" content="${esc(img)}" />`,
    `<meta data-prerender name="twitter:card" content="summary_large_image" />`,
    `<meta data-prerender name="twitter:title" content="${esc(r.title)}" />`,
    `<meta data-prerender name="twitter:description" content="${esc(r.description)}" />`,
    `<meta data-prerender name="twitter:image" content="${esc(img)}" />`,
    orgLd,
  ]
  const head = `<!--seo:start-->\n    ${tags.filter(Boolean).join('\n    ')}\n    <!--seo:end-->`
  // A function, so "$" in a title is not read as a replacement pattern.
  return template.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => head)
}
