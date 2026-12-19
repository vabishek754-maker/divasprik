import { collections, type CollectionData, type CollectionName } from '../src/content/schema.js'
import { ConflictError, DatabaseError, type Store } from './mysql-store.js'

/** Admin API: one POST endpoint. Served by api/admin.ts on the live site and scripts/admin-dev.ts on this computer. */

const COOKIE = 'dvsk_admin'
const SESSION_MS = 8 * 60 * 60 * 1000
const MIN_PASSWORD = 12
const MAX_UPLOAD = 3 * 1024 * 1024
const MAX_FAILS = 8
const FAIL_WINDOW = 15 * 60 * 1000

const enc = new TextEncoder()

async function hmac(password: string, message: string) {
  const key = await crypto.subtle.importKey('raw', enc.encode(`divasprik-admin:${password}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message))
  return Array.from(new Uint8Array(sig), (x) => x.toString(16).padStart(2, '0')).join('')
}

/** Constant-time comparison. */
function same(a: string, b: string) {
  if (a.length !== b.length) return false
  let d = 0
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return d === 0
}

/** Best effort: kept in memory, so it resets when the server instance does. */
const fails = new Map<string, { n: number; since: number }>()

function blocked(ip: string) {
  const f = fails.get(ip)
  if (!f) return false
  if (Date.now() - f.since > FAIL_WINDOW) {
    fails.delete(ip)
    return false
  }
  return f.n >= MAX_FAILS
}

function reply(status: number, body: unknown, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers } })
}

/** Decide the image type from its first bytes, not from its name. */
function sniff(base64: string): 'webp' | 'jpg' | 'png' | null {
  let b: string
  try {
    b = atob(base64.slice(0, 24))
  } catch {
    return null
  }
  if (b.startsWith('RIFF') && b.slice(8, 12) === 'WEBP') return 'webp'
  if (b.startsWith('\xff\xd8\xff')) return 'jpg'
  if (b.startsWith('\x89PNG')) return 'png'
  return null
}

function hostOf(origin: string | null) {
  try {
    return origin ? new URL(origin).host : null
  } catch {
    return null
  }
}

const isCollection = (v: unknown): v is CollectionName => typeof v === 'string' && Object.hasOwn(collections, v)

export async function handleAdmin(req: Request, opts: { password?: string; ip: string; store: () => Store }): Promise<Response> {
  if (req.method !== 'POST') return reply(405, { error: 'Method not allowed' })
  // JSON only, and only from this site: another website cannot act for a signed-in user.
  const origin = req.headers.get('origin')
  const host = req.headers.get('host') ?? new URL(req.url).host
  if (!req.headers.get('content-type')?.startsWith('application/json') || hostOf(origin) !== host) return reply(403, { error: 'Request refused' })

  const password = opts.password ?? ''
  if (password.length < MIN_PASSWORD) {
    return reply(503, { error: `The admin panel is not set up yet. Set ADMIN_PASSWORD (at least ${MIN_PASSWORD} characters) on the server.` })
  }

  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  } catch {
    return reply(400, { error: 'Invalid request' })
  }

  const cookie = (value: string, maxAge: number) =>
    `${COOKIE}=${value}; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${origin?.startsWith('https:') ? '; Secure' : ''}`

  if (body.action === 'login') {
    if (blocked(opts.ip)) return reply(429, { error: 'Too many wrong passwords. Try again in 15 minutes.' })
    const given = typeof body.password === 'string' ? body.password : ''
    if (!same(await hmac(password, given), await hmac(password, password))) {
      const f = fails.get(opts.ip) ?? { n: 0, since: Date.now() }
      f.n++
      fails.set(opts.ip, f)
      await new Promise((r) => setTimeout(r, 700))
      return reply(401, { error: 'That password is not correct.' })
    }
    fails.delete(opts.ip)
    const exp = String(Date.now() + SESSION_MS)
    return reply(200, { ok: true }, { 'Set-Cookie': cookie(`${exp}.${await hmac(password, `session:${exp}`)}`, SESSION_MS / 1000) })
  }
  if (body.action === 'logout') return reply(200, { ok: true }, { 'Set-Cookie': cookie('', 0) })

  const cookies = (req.headers.get('cookie') ?? '').split(/;\s*/)
  const token = cookies.find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1) ?? ''
  const [exp = '', sig = ''] = token.split('.')
  if (!(Number(exp) > Date.now()) || !same(sig, await hmac(password, `session:${exp}`))) return reply(401, { error: 'Please sign in.' })

  try {
    const store = opts.store()
    switch (body.action) {
      case 'load': {
        const names = Object.keys(collections) as CollectionName[]
        const [uploads, loaded] = await Promise.all([store.listUploads(), Promise.all(names.map((n) => store.read(n)))])
        return reply(200, { uploads, collections: Object.fromEntries(names.map((n, i) => [n, loaded[i]])) })
      }
      case 'upload': {
        const data = typeof body.data === 'string' ? body.data : ''
        if (data.length * 0.75 > MAX_UPLOAD) return reply(413, { error: 'That image is too large. Use one under 3 MB.' })
        const ext = sniff(data)
        if (!ext || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return reply(422, { error: 'Only JPG, PNG and WebP images can be uploaded.' })
        const base =
          String(body.name ?? '')
            .replace(/\.[^.]*$/, '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .slice(0, 50)
            .replace(/^-+|-+$/g, '') || 'image'
        // The random suffix means an upload can never replace an existing file.
        const path = `/uploads/${base}-${crypto.randomUUID().slice(0, 8)}.${ext}`
        await store.addUpload(path, Buffer.from(data, 'base64'))
        return reply(200, { path })
      }
      case 'save': {
        if (!isCollection(body.collection)) return reply(400, { error: 'Unknown content type' })
        const parsed = collections[body.collection].safeParse(body.data)
        if (!parsed.success) {
          const issue = parsed.error.issues[0]
          return reply(422, { error: `${issue.message} (${issue.path.join(' › ') || body.collection})` })
        }
        const version = await store.save(body.collection, parsed.data as CollectionData[CollectionName], String(body.version ?? ''))
        return reply(200, { data: parsed.data, version })
      }
      default:
        return reply(400, { error: 'Unknown action' })
    }
  } catch (e) {
    if (e instanceof ConflictError) return reply(409, { error: 'This content was changed somewhere else. Reload the page, then make your change again.' })
    if (e instanceof DatabaseError) return reply(503, { error: e.message })
    console.error('[admin]', e)
    return reply(502, { error: 'The server could not complete that. Nothing on the site was changed. Please try again.' })
  }
}
