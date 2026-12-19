import { sharedStore } from '../server/mysql-store.js'
import { servePage } from '../server/site.js'

/** Served at /portfolio/<slug> and /blogs/<slug> (see vercel.json). */
export const GET = (req: Request) => {
  const url = new URL(req.url)
  const template = async () => {
    const res = await fetch(new URL('/', url.origin))
    if (!res.ok) throw new Error(`Could not read the home page (${res.status})`)
    return res.text()
  }
  return servePage(() => sharedStore(process.env), url.searchParams.get('type') ?? '', url.searchParams.get('slug') ?? '', template)
}
