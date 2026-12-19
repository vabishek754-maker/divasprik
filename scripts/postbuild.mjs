/**
 * Post-build SEO step.
 *  1. Writes a static HTML file per route (dist/<route>/index.html) whose <head>
 *     already contains the right title, description, canonical, Open Graph and
 *     Twitter tags, plus base JSON-LD. Crawlers and link-preview bots that do not
 *     run JavaScript still see correct metadata.
 *  2. Generates sitemap.xml and robots.txt.
 *  3. Writes 404.html (noindex) and host redirect rules for legacy URLs.
 *
 * Content modules are loaded through Vite's SSR loader, so this script reads the
 * same TypeScript data (including the VITE_SHOW_SAMPLE_CONTENT flag) as the app.
 */
import { createServer } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

// Own cache folder and no dependency pre-bundling: sharing node_modules/.vite would
// wipe the cache of a running `npm run dev` and leave its lazy pages blank.
const vite = await createServer({
  root,
  cacheDir: join(root, 'node_modules/.vite-postbuild'),
  optimizeDeps: { noDiscovery: true },
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
})
try {
  const { routeMeta, legacyRedirects } = await vite.ssrLoadModule('/src/seo/routeMeta.ts')
  const { SITE_URL, COMPANY } = await vite.ssrLoadModule('/src/lib/constants.ts')
  const { products } = await vite.ssrLoadModule('/src/data/products.ts')
  const { allPosts } = await vite.ssrLoadModule('/src/data/blogs.ts')

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const abs = (p) => (p.startsWith('http') ? p : `${SITE_URL}${p}`)

  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY.name,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    email: COMPANY.email,
    telephone: COMPANY.phoneHref.replace('tel:', ''),
    address: { '@type': 'PostalAddress', addressLocality: COMPANY.location.city, addressRegion: COMPANY.location.region, addressCountry: COMPANY.location.countryCode },
    ...(COMPANY.social.length ? { sameAs: COMPANY.social.map((s) => s.href) } : {}),
  }

  /** @type {{path:string,title:string,description:string,image?:string,type?:string,noindex?:boolean,changefreq?:string,priority?:number,lastmod?:string,sitemap?:boolean}[]} */
  const routes = Object.values(routeMeta).map((r) => ({ ...r, sitemap: !r.noindex }))

  for (const p of products) {
    routes.push({
      path: `/products/${p.slug}`,
      title: `${p.name} | Divasprik`,
      description: p.description,
      image: p.image,
      noindex: !!p.sample,
      sitemap: !p.sample,
      changefreq: 'monthly',
      priority: 0.7,
    })
  }
  for (const post of allPosts) {
    routes.push({
      path: `/blogs/${post.slug}`,
      title: `${post.title} | Divasprik Blog`,
      description: post.excerpt,
      image: post.cover,
      type: 'article',
      noindex: !!post.sample,
      sitemap: !post.sample,
      changefreq: 'monthly',
      priority: 0.6,
      lastmod: post.updated || post.date,
    })
  }

  const template = await readFile(join(dist, 'index.html'), 'utf8')
  if (!template.includes('<!--seo:start-->')) throw new Error('SEO markers missing from dist/index.html')

  const headFor = (r) => {
    const url = abs(r.path === '/' ? '/' : r.path)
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
      `<script data-prerender type="application/ld+json">${JSON.stringify(orgLd).replace(/</g, '\\u003c')}</script>`,
    ]
    return `<!--seo:start-->\n    ${tags.filter(Boolean).join('\n    ')}\n    <!--seo:end-->`
  }
  const render = (r) => template.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, headFor(r))

  for (const r of routes) {
    const out = r.path === '/' ? join(dist, 'index.html') : join(dist, r.path.replace(/^\//, ''), 'index.html')
    await mkdir(dirname(out), { recursive: true })
    await writeFile(out, render(r))
  }

  // 404
  await writeFile(
    join(dist, '404.html'),
    render({ path: '/404', title: 'Page not found | Divasprik', description: 'The page you are looking for could not be found.', noindex: true }),
  )

  // Sitemap
  const today = new Date().toISOString().slice(0, 10)
  const urls = routes
    .filter((r) => r.sitemap)
    .map(
      (r) => `  <url>
    <loc>${esc(abs(r.path === '/' ? '/' : r.path))}</loc>
    <lastmod>${r.lastmod || today}</lastmod>
    <changefreq>${r.changefreq || 'monthly'}</changefreq>
    <priority>${(r.priority ?? 0.5).toFixed(1)}</priority>
  </url>`,
    )
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  )

  // robots.txt
  await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

  // Netlify-style redirects (Cloudflare Pages reads this file too). Vercel uses vercel.json.
  const redirects = legacyRedirects.map((r) => `${r.from}  ${r.to.split('#')[0]}  301`)
  // Every real route is prerendered above, so anything else is a genuine 404 (the SPA still renders the 404 page).
  redirects.push('/*  /404.html  404')
  await writeFile(join(dist, '_redirects'), redirects.join('\n') + '\n')

  console.log(`✓ postbuild: ${routes.length} routes prerendered, sitemap with ${urls.length} URLs, robots.txt, 404.html, _redirects`)
} finally {
  await vite.close()
}
