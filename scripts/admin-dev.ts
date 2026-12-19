import type { IncomingMessage, ServerResponse } from 'node:http'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { loadEnv, type Connect, type Plugin, type ResolvedConfig } from 'vite'
import { handleAdmin } from '../server/admin-core'
import { sharedStore } from '../server/mysql-store'
import { serveContent, servePage, serveSitemap, serveUpload } from '../server/site'

const MAX_BODY = 6 * 1024 * 1024

async function toRequest(req: IncomingMessage): Promise<Request | null> {
  const chunks: Buffer[] = []
  let size = 0
  for await (const c of req as AsyncIterable<Buffer>) {
    size += c.length
    if (size <= MAX_BODY) chunks.push(c)
  }
  if (size > MAX_BODY) return null
  const headers = new Headers()
  for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v)
  return new Request(`http://${req.headers.host}/api/admin`, { method: req.method, headers, body: req.method === 'POST' ? Buffer.concat(chunks).toString('utf8') : undefined })
}

async function send(res: ServerResponse, out: Response) {
  res.statusCode = out.status
  out.headers.forEach((v, k) => res.setHeader(k, v))
  res.end(Buffer.from(await out.arrayBuffer()))
}

/** The same addresses as the functions in api/ and the rewrites in vercel.json. */
function routes(config: ResolvedConfig, built: boolean): Connect.NextHandleFunction {
  const env = loadEnv(config.mode, config.root, ['ADMIN_', 'MYSQL_'])
  const store = () => sharedStore(env)
  return async (req, res, next) => {
    try {
      const path = decodeURI((req.url ?? '/').split('?')[0])
      if (path === '/api/admin') {
        const r = await toRequest(req)
        return await send(res, r ? await handleAdmin(r, { password: env.ADMIN_PASSWORD, ip: req.socket.remoteAddress ?? 'unknown', store }) : new Response('{"error":"That image is too large."}', { status: 413 }))
      }
      if (path === '/api/content') return await send(res, await serveContent(store))
      if (path === '/sitemap-content.xml') return await send(res, await serveSitemap(store))
      const upload = path.match(/^\/uploads\/([^/]+)$/)
      if (upload) {
        const out = await serveUpload(store, upload[1])
        // Images that came with the project are also in public/uploads.
        return out.ok ? await send(res, out) : next()
      }
      const page = built && path.match(/^\/(portfolio|blogs)\/([^/.]+)$/)
      if (page) return await send(res, await servePage(store, page[1] === 'blogs' ? 'article' : 'project', page[2], () => readFile(join(config.root, 'dist/index.html'), 'utf8')))
      next()
    } catch (e) {
      next(e)
    }
  }
}

/** Connects `npm run dev` and `npm run preview` to MySQL, and keeps unpublished drafts out of the site's JavaScript. */
export function contentAdmin(): Plugin {
  return {
    name: 'divasprik-content-admin',
    enforce: 'pre',
    transform(code, id) {
      const key = /[\\/]src[\\/]content[\\/]portfolio\.json$/.test(id) ? 'items' : /[\\/]src[\\/]content[\\/]blogs\.json$/.test(id) ? 'posts' : null
      if (!key) return
      const data = JSON.parse(code) as Record<string, { published: boolean }[]>
      return { code: JSON.stringify({ [key]: data[key].filter((x) => x.published) }), map: null }
    },
    configureServer(server) {
      server.middlewares.use(routes(server.config, false))
    },
    configurePreviewServer(server) {
      server.middlewares.use(routes(server.config, true))
    },
  }
}
