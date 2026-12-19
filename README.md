# Divasprik: AI Enterprise Solutions website

The official website for **Divasprik** (Intelligence Beyond): a five-page, production-ready React site with a liquid-glass design system, Three.js scenes, GSAP scroll storytelling and full technical SEO.

| | |
|---|---|
| Framework | React 19 · Vite 8 · TypeScript · React Router 7 |
| Styling | Tailwind CSS 4 (design tokens in `src/styles/globals.css`) |
| 3D | Three.js · React Three Fiber · drei (lazy-loaded, with SVG fallbacks) |
| Motion | GSAP + ScrollTrigger · Framer Motion · Lenis smooth scroll |
| Forms | React Hook Form · Zod · serverless email endpoint (`api/contact.ts`) |
| SEO | React 19 native head tags + build-time prerendered meta, sitemap, robots, JSON-LD |

---

## Quick start

```bash
npm install
cp .env.example .env        # then edit values
npm run dev                 # http://localhost:5173
npm run build               # type-check + build + prerender SEO into dist/
npm run preview             # serve dist/ at http://localhost:4173
```

Requires **Node 20.19+** (developed on Node 24).

### Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `VITE_SITE_URL` | build | Canonical origin for canonical URLs, OG tags, sitemap and JSON-LD. Default `https://divasprik.com`. |
| `VITE_CONTACT_ENDPOINT` | build | URL the contact form POSTs JSON to, e.g. `/api/contact`. If empty, the form shows an error with direct contact details; it **never** shows a fake success. |
| `VITE_SHOW_SAMPLE_CONTENT` | build | `true` shows clearly labelled *Sample* blog posts and products, so you can preview layouts. Keep it `false` in production. Sample pages are `noindex` and left out of the sitemap. |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `ALLOWED_ORIGIN` | hosting runtime | Used by the serverless function `api/contact.ts`. |

---

## Pages and routes

| Route | Page |
|---|---|
| `/` | Home: hero 3D, expertise marquee, about intro, solutions, products, technology orbit, Why Divasprik, insights, CTA |
| `/about` | Story, mission and vision, horizontal-scroll philosophy, expertise, animated approach timeline |
| `/products` | Solutions detail (anchors match the old `/services#…` URLs), product carousel and filterable catalogue |
| `/products/:slug` | Reusable product detail page (overview, problem, features, benefits, technical, screenshots, demo CTA) |
| `/portfolio`, `/portfolio/:slug` | Projects, services, and a page per project |
| `/admin` | Password-protected content editor (noindex) |
| `/blogs` | Featured article, featured carousel, search, category filters, Load More |
| `/blogs/:slug` | Article with TOC, breadcrumbs, sharing, related-articles carousel, Article JSON-LD |
| `/contact` | Contact details, validated enquiry form, lightweight map |
| `/privacy-policy`, `/terms` | Baseline legal pages |
| `*` | 404 (noindex) |

**Legacy redirects** (301): `/services → /products#solutions`, `/why-us → /about`, `/blog → /blogs`, `/privacy → /privacy-policy`. They are defined once in `src/seo/routeMeta.ts` and emitted for Netlify/Cloudflare (`dist/_redirects`), for Vercel (`vercel.json`) and inside the SPA router.

---

## Content: what is real, and what you need to supply

Every fact on the site comes from the existing divasprik.com. **Nothing has been invented.**

- **Company facts** are in `src/lib/constants.ts`: email, phone, Coimbatore location, tagline, the "5+ years" line and industries.
- **Services** are in `src/data/services.ts`: the four service lines and their scope bullets, verbatim from `/services`.
- **Products** are in `src/data/products.ts`. The current site lists **no products**, so `publishedProducts` is empty and the site shows an honest "in development" state. Add a product object and it appears automatically in the cards, filters, carousel, detail page, footer, sitemap and JSON-LD. Only categories that have products appear as filters.
- **Blog posts** are in `src/data/blogs.ts`. The current site has **no articles**, so the blog shows an empty state. Posts use structured content blocks (`p`, `h2`, `h3`, `ul`, `quote`). All reads go through `src/services/blogService.ts`, so moving to a headless CMS means replacing those functions with API calls that return the same `BlogPost` shape.
- **Testimonials, client logos, awards, ratings and prices** are deliberately absent. None have been verified.

### Content approval checklist (before launch)

1. **Vision statement** (`src/components/sections/about/MissionVision.tsx`). The mission is the published one. The vision line is *proposed* copy combined with the published "Quality & Best Service is our Vision". Confirm or replace it.
2. **About › Philosophy, Approach and Why Divasprik copy.** It is derived from the site's own statements. Review the wording.
3. **Privacy Policy and Terms** (`src/pages/Legal.tsx`). These are plain-language baselines that describe how this site actually works. Have them reviewed by counsel.
4. **WhatsApp.** Set `COMPANY.whatsapp` once the official number is confirmed. The CTA stays hidden until then.
5. **Social profiles and working hours.** Add them to `COMPANY.social` and `COMPANY.hours`. They then flow into the footer, the contact page and `Organization.sameAs`.
6. **Street address.** The map shows the Coimbatore city centre only. Update `COMPANY.location` if a full address should be published.
7. **Images.** `src/assets/images/team.jpg` and `public/og-image.jpg` come from the current site. The logo mark is `src/assets/logo/divasprik-mark.png` (256 px). A higher-resolution or SVG logo would sharpen it on large displays.

---

## Admin panel

`/admin` edits the portfolio, the blog and every content photo on the site. Everything is kept in MySQL (`database/schema.sql`), including uploaded images. The website reads it on each visit, so a change shows on the next refresh, with no rebuild.

| Table | Holds |
| --- | --- |
| `projects` | Portfolio |
| `articles` | Blogs |
| `site_images` | Photos replaced under *Site images* |
| `uploads`, `upload_parts` | Uploaded images |
| `content_versions` | Stops two open admin windows overwriting each other |

**On your computer:** start MySQL in XAMPP, put `ADMIN_PASSWORD` and the `MYSQL_*` values from `.env.example` in `.env.local`, run `npm run db:setup` once, then `npm run dev`. View the tables at `http://localhost/phpmyadmin` (Apache must be running too).

**On the live site:** you need a MySQL database that the host can reach over the internet; XAMPP on your computer cannot be used. Set the same variables on Vercel, put that database's values in `.env.local` and run `npm run db:setup` once to create the tables. Use a database user that can only access this one database.

If the database is down, visitors see the starting content in `src/content/*.json`. Drafts never leave the server. The login limit is per server instance, so use a long password. `src/data/siteImages.ts` lists the default photo for each place.

---

## Architecture

```
api/contact.ts              Serverless enquiry → email (Resend), with validation and spam checks
scripts/postbuild.mjs       Prerenders per-route <head>, sitemap.xml, robots.txt, 404.html, _redirects
src/
  assets/                   logo and images
  components/
    layout/                 Navbar, Footer, PageTransition, SmoothScroll (Lenis), Loader, LiquidCursor
    common/                 Button, Container, SectionHeading, LiquidCard, Logo, Breadcrumbs,
                            LiquidBackground (SMIL blob morph), NetworkMark, CoverArt, Marquee …
    animations/             ScrollReveal, TextReveal, LiquidReveal, MagneticButton, ParallaxSection
    three/                  Scene3D (progressive loader), HeroScene (Canvas), LiquidSphere,
                            GlobalNetwork, TechnologyOrbit
    carousel/               Carousel (generic), ProductCarousel, BlogCarousel, RelatedArticles
    cards/                  BlogCard, ProductCard
    sections/{home,about,products,blogs,contact,shared}/
  pages/                    Home, About, Products, ProductDetails, Blogs, BlogDetails, Contact, Legal, NotFound
  data/                     navigation, services, products, blogs (content separate from presentation)
  hooks/                    useMediaQuery, useReducedMotion, useScrollProgress, useWebGL
  services/                 contactService, blogService
  seo/                      SEO.tsx, structuredData.ts, routeMeta.ts
  lib/                      animations (GSAP registration and Lenis bridge), validation (Zod), constants, intro
  styles/globals.css        Design tokens, liquid-glass utilities, type scale, reduced-motion rules
```

### Design system

The tokens live in `@theme` in `globals.css`: milk `#FAF8FC`, lavender `#F5EFF9`, blush `#FCEBF5`, magenta `#D72A91`, orchid `#A62EAD`, purple `#792DA7`, violet `#4B216D`, ink `#292333`, line `#EDE4F0`. Muted text is darkened slightly (`#6C6676`) from the brief's `#777180` to meet WCAG AA on the milk background.

- `.glass`, `.glass-tint`: liquid-glass surfaces (backdrop blur, inner highlights, soft shadow)
- `.ring-liquid`: animated conic gradient border on hover or focus
- `.bg-brand`, `.bg-soft`, `.bg-accent`, `.text-gradient`: the three brand gradients
- `.t-display / .t-h1 / .t-h2 / .t-h3 / .t-lead / .t-eyebrow`: fluid `clamp()` type scale
- Typefaces: Plus Jakarta Sans (variable) for display and UI, plus Instrument Serif italic for editorial accents. Both are self-hosted through Fontsource.

### 3D and performance strategy

- All WebGL code lives in one lazily imported chunk (`three-*.js`, about 264 kB gzip). **It is never on the critical path.**
- `Scene3D` first renders a lightweight SVG fallback (`NetworkMark`). It loads WebGL only if WebGL exists, reduced motion is off, and the element is near the viewport. It fades the fallback out only after the scene has drawn its first frames.
- Detail scales with a device tier (cores, memory and viewport): geometry detail, particle counts, DPR and glass transmission.
- Offscreen canvases switch to `frameloop="never"`. Lighting uses Lightformers, so no HDR files are downloaded.
- Route-level code splitting, and Home loads eagerly for LCP. Zod and React Hook Form load only on `/contact`.

### Accessibility

Skip link, semantic landmarks, one `h1` per page, labelled form fields with `aria-invalid`/`aria-describedby` and live error messages, a keyboard-operable tablist (technology orbit) and carousels (arrow keys, buttons, ARIA carousel roles), visible focus rings, and `prefers-reduced-motion` support. Reduced motion disables Lenis, GSAP reveals, SMIL morphs, the cursor glow, the loader and WebGL.

---

## SEO

- **Per-route metadata** lives in `src/seo/routeMeta.ts` and is rendered by `<SEO>` through React 19's native `<title>`/`<meta>` hoisting.
- **Static prerendering of `<head>`.** `npm run build` writes `dist/<route>/index.html` for every route, including published products and posts, with the correct title, description, canonical, Open Graph, Twitter and Organization JSON-LD. Crawlers and link-preview bots see correct tags without running JavaScript.
- **JSON-LD**: Organization, WebSite, BreadcrumbList, Service ItemList, BlogPosting (articles), and SoftwareApplication (products, without ratings or prices).
- `sitemap.xml` and `robots.txt` are generated at build time from the same data. Sample content is excluded.

---

## Deployment

### Vercel (recommended; includes the contact function)

1. Import the repository. The framework preset is **Vite**, the build command is `npm run build`, and the output is `dist`.
2. Set the environment variables: `VITE_SITE_URL`, `VITE_CONTACT_ENDPOINT=/api/contact`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `ALLOWED_ORIGIN`.
3. Verify the sending domain in Resend so `CONTACT_FROM_EMAIL` can send.
4. Deploy. `vercel.json` adds the legacy 301 redirects, clean URLs, immutable asset caching and security headers. Unknown URLs get `404.html` with a real 404 status.

### Netlify or Cloudflare Pages

Build with `npm run build` and publish `dist`. `dist/_redirects` supplies the 301s and the 404 fallback. Point `VITE_CONTACT_ENDPOINT` at your form backend (a Netlify function, Formspree, Web3Forms or your own API). It must return a 2xx status only when the message is accepted.

### Static or Nginx

Serve `dist/`. Each route has its own `index.html`. Map 404s to `/404.html`, and add the four legacy redirects as 301s.

### Post-launch

- Submit `https://divasprik.com/sitemap.xml` in Google Search Console.
- Run Lighthouse on `/`, `/about` and `/contact` on the production URL.
- Send a test enquiry and confirm it arrives in the inbox.

---

## Development notes

- `npm run typecheck` runs TypeScript (project references).
- The form's spam protection uses a honeypot field, a minimum fill time on the client, and server-side validation plus a link-count heuristic. Add a CAPTCHA such as Cloudflare Turnstile if spam appears.
- To preview layouts with sample data: `VITE_SHOW_SAMPLE_CONTENT=true npm run dev`.
