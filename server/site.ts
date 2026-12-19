import { esc, withHead } from './head.js'
import type { Store } from './mysql-store.js'

/**
 * What the public website reads from the database. Used by the functions in api/
 * on the live site and by scripts/admin-dev.ts on this computer.
 */
const SITE_URL = 'https://divasprik.com'
/** Browsers always ask again; the hosting network may reuse an answer for 10 seconds. */
const FRESH = 'public, max-age=0, s-maxage=10, must-revalidate'

type GetStore = () => Store

async function guard(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn()
  } catch (e) {
    console.error('[site]', e instanceof Error ? e.message : e)
    return new Response('{"error":"Content is not available"}', { status: 503, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })
  }
}

/** Published projects, published articles and replaced photos, as JSON. */
export const serveContent = (store: GetStore) =>
  guard(async () => new Response(JSON.stringify(await store().publicContent()), { headers: { 'Content-Type': 'application/json', 'Cache-Control': FRESH } }))

/** An uploaded image. Its address contains a random part and its content never changes, so it can be kept for good. */
export const serveUpload = (store: GetStore, file: string) =>
  guard(async () => {
    const hit = /^[a-z0-9][a-z0-9-]*\.(webp|jpg|png)$/.test(file) ? await store().getUpload(`/uploads/${file}`) : null
    if (!hit) return new Response('Not found', { status: 404 })
    return new Response(new Uint8Array(hit.bytes), { headers: { 'Content-Type': hit.mime, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } })
  })

/** The HTML of one project or article, with its own title, description and preview image. */
export const servePage = (store: GetStore, type: string, slug: string, template: () => Promise<string>) =>
  guard(async () => {
    const html = await template()
    const { projects, posts } = await store().publicContent()
    const orgLd = html.match(/<script data-prerender type="application\/ld\+json">[\s\S]*?<\/script>/)?.[0] ?? ''
    const p = type === 'project' ? projects.find((x) => x.slug === slug) : undefined
    const a = type === 'article' ? posts.find((x) => x.slug === slug) : undefined
    const head = p
      ? { path: `/portfolio/${p.slug}`, title: `${p.title} | Divasprik Portfolio`, description: p.summary, image: p.cover?.src }
      : a
        ? { path: `/blogs/${a.slug}`, title: `${a.title} | Divasprik Blog`, description: a.excerpt, image: a.cover, type: 'article' }
        : { path: '/404', title: 'Page not found | Divasprik', description: 'The page you are looking for could not be found.', noindex: true }
    return new Response(withHead(html, head, SITE_URL, orgLd), { status: p || a ? 200 : 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': FRESH } })
  })

/** Sitemap of the projects and articles. The fixed pages are in sitemap.xml, written at build time. */
export const serveSitemap = (store: GetStore) =>
  guard(async () => {
    const { projects, posts } = await store().publicContent()
    const urls = [
      ...projects.map((p) => `<url><loc>${SITE_URL}/portfolio/${esc(p.slug)}</loc></url>`),
      ...posts.map((a) => `<url><loc>${SITE_URL}/blogs/${esc(a.slug)}</loc><lastmod>${esc(a.updated || a.date)}</lastmod></url>`),
    ]
    return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`, {
      headers: { 'Content-Type': 'application/xml', 'Cache-Control': FRESH },
    })
  })
