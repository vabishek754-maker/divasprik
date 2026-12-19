import { sharedStore } from '../server/mysql-store.js'
import { serveSitemap } from '../server/site.js'

/** Served at /sitemap-content.xml (see vercel.json). */
export const GET = () => serveSitemap(() => sharedStore(process.env))
