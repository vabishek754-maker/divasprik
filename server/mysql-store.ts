import mysql, { type Pool, type PoolConnection, type ResultSetHeader, type RowDataPacket } from 'mysql2/promise'
import type { AdminBlogPost, CollectionData, CollectionName, PortfolioItem } from '../src/content/schema.js'

/** Reads and writes the website's content. The tables are described in database/schema.sql. */

export class ConflictError extends Error {}
/** The database is off, unreachable or not set up: the admin panel shows this message. */
export class DatabaseError extends Error {}

type Env = Record<string, string | undefined>
type Saved<K extends CollectionName> = { data: CollectionData[K]; version: string }

/** What visitors may see: published items only. */
export interface PublicContent {
  projects: PortfolioItem[]
  posts: AdminBlogPost[]
  images: CollectionData['images']['overrides']
}

const PART = 512 * 1024
const MIME = { webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png' } as const

// MariaDB returns JSON columns as text, MySQL 8 as parsed values.
const json = <T>(v: unknown): T => (typeof v === 'string' ? JSON.parse(v) : v) as T

const toProject = (r: RowDataPacket): PortfolioItem => ({
  slug: r.slug,
  title: r.title,
  category: r.category,
  url: r.url,
  client: r.client,
  year: r.project_year,
  summary: r.summary,
  overview: r.overview,
  highlights: json(r.highlights),
  services: json(r.services),
  technologies: json(r.technologies),
  cover: r.cover_src ? { src: r.cover_src, alt: r.cover_alt } : null,
  gallery: json(r.gallery),
  published: !!r.published,
})

const toArticle = (r: RowDataPacket): AdminBlogPost => ({
  slug: r.slug,
  title: r.title,
  excerpt: r.excerpt,
  category: r.category,
  date: r.article_date,
  ...(r.updated_date ? { updated: r.updated_date } : {}),
  ...(r.author_name ? { author: { name: r.author_name, ...(r.author_role ? { role: r.author_role } : {}) } } : {}),
  ...(r.cover_src ? { cover: r.cover_src } : {}),
  art: r.art,
  ...(r.featured ? { featured: true } : {}),
  content: json(r.content),
  published: !!r.published,
})

type Row = Record<string, string | number | null> & { slug: string }

const fromProject = (p: PortfolioItem): Row => ({
  slug: p.slug,
  title: p.title,
  category: p.category,
  url: p.url,
  client: p.client,
  project_year: p.year,
  summary: p.summary,
  overview: p.overview,
  highlights: JSON.stringify(p.highlights),
  services: JSON.stringify(p.services),
  technologies: JSON.stringify(p.technologies),
  cover_src: p.cover?.src ?? null,
  cover_alt: p.cover?.alt ?? '',
  gallery: JSON.stringify(p.gallery),
  published: +p.published,
})

const fromArticle = (p: AdminBlogPost): Row => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  category: p.category,
  article_date: p.date,
  updated_date: p.updated ?? null,
  author_name: p.author?.name ?? null,
  author_role: p.author?.role ?? null,
  cover_src: p.cover ?? null,
  art: p.art,
  featured: +!!p.featured,
  content: JSON.stringify(p.content),
  published: +p.published,
})

/** Makes a table match the list: updates or adds each row in order, and removes the rest. Names come from this file, never from a request. */
async function replaceRows(c: PoolConnection, table: 'projects' | 'articles', rows: Row[]) {
  if (rows.length) await c.query(`DELETE FROM ${table} WHERE slug NOT IN (?)`, [rows.map((r) => r.slug)])
  else await c.query(`DELETE FROM ${table}`)
  for (const [i, row] of rows.entries()) {
    const r: Row = { ...row, sort_order: i }
    const cols = Object.keys(r)
    const update = cols.filter((k) => k !== 'slug').map((k) => `${k} = VALUES(${k})`)
    await c.execute(`INSERT INTO ${table} (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')}) ON DUPLICATE KEY UPDATE ${update.join(', ')}`, Object.values(r))
  }
}

export function mysqlStore(env: Env) {
  if (!env.MYSQL_DATABASE) throw new DatabaseError('The database is not set up yet. Add the MYSQL settings on the server (see README.md).')
  const pool: Pool = mysql.createPool({
    host: env.MYSQL_HOST || '127.0.0.1',
    port: Number(env.MYSQL_PORT) || 3306,
    user: env.MYSQL_USER || 'root',
    password: env.MYSQL_PASSWORD || '',
    database: env.MYSQL_DATABASE,
    ssl: env.MYSQL_SSL === 'true' ? {} : undefined,
    charset: 'utf8mb4',
    dateStrings: true,
    connectionLimit: 4,
    maxIdle: 1,
    idleTimeout: 30_000,
    connectTimeout: 6_000,
  })

  /** Turns "cannot connect" into a message that says what to do. */
  async function run<T>(fn: () => Promise<T>): Promise<T> {
    try {
      return await fn()
    } catch (e) {
      const code = (e as { code?: string }).code ?? ''
      if (/^(ECONNREFUSED|ETIMEDOUT|ENOTFOUND|ECONNRESET|EHOSTUNREACH|PROTOCOL_CONNECTION_LOST|ER_ACCESS_DENIED_ERROR|ER_DBACCESS_DENIED_ERROR)$/.test(code)) {
        console.error('[mysql]', code)
        throw new DatabaseError('Cannot reach the MySQL database. On this computer, open XAMPP and press Start next to MySQL, then try again.')
      }
      if (code === 'ER_NO_SUCH_TABLE' || code === 'ER_BAD_DB_ERROR') throw new DatabaseError('The database tables are missing. Run "npm run db:setup" once.')
      throw e
    }
  }
  const rows = async (sql: string, args: (string | number)[] = []) => (await pool.execute<RowDataPacket[]>(sql, args))[0]

  const readers: { [K in CollectionName]: (live: boolean) => Promise<CollectionData[K]> } = {
    portfolio: async (live) => ({ items: (await rows(`SELECT * FROM projects ${live ? 'WHERE published = 1' : ''} ORDER BY sort_order, id`)).map(toProject) }),
    blogs: async (live) => ({ posts: (await rows(`SELECT * FROM articles ${live ? 'WHERE published = 1' : ''} ORDER BY sort_order, id`)).map(toArticle) }),
    images: async () => ({ overrides: Object.fromEntries((await rows('SELECT slot, src, alt FROM site_images')).map((r) => [r.slot, { src: r.src, alt: r.alt }])) }),
  }

  const store = {
    /** Version first: if someone saves in between, the next save is refused rather than lost. */
    read: <K extends CollectionName>(name: K): Promise<Saved<K>> =>
      run(async () => {
        const [v] = await rows('SELECT version FROM content_versions WHERE collection = ?', [name])
        return { data: await readers[name](false), version: String(v?.version ?? 0) }
      }),

    publicContent: (): Promise<PublicContent> =>
      run(async () => {
        const [p, b, i] = await Promise.all([readers.portfolio(true), readers.blogs(true), readers.images(true)])
        return { projects: p.items, posts: b.posts, images: i.overrides }
      }),

    /** All or nothing. Throws ConflictError if the content is no longer at `version`. */
    save: <K extends CollectionName>(name: K, data: CollectionData[K], version: string): Promise<string> =>
      run(async () => {
        const c = await pool.getConnection()
        try {
          // Refuse values that do not fit instead of cutting them short.
          await c.query("SET SESSION sql_mode = CONCAT(@@sql_mode, ',STRICT_TRANS_TABLES')")
          await c.beginTransaction()
          const [[v]] = await c.execute<RowDataPacket[]>('SELECT version FROM content_versions WHERE collection = ? FOR UPDATE', [name])
          if (String(v?.version ?? 0) !== version) throw new ConflictError()
          if (name === 'portfolio') await replaceRows(c, 'projects', (data as CollectionData['portfolio']).items.map(fromProject))
          else if (name === 'blogs') await replaceRows(c, 'articles', (data as CollectionData['blogs']).posts.map(fromArticle))
          else {
            await c.query('DELETE FROM site_images')
            for (const [slot, o] of Object.entries((data as CollectionData['images']).overrides)) await c.execute('INSERT INTO site_images (slot, src, alt) VALUES (?, ?, ?)', [slot, o.src, o.alt])
          }
          await c.execute('INSERT INTO content_versions (collection, version) VALUES (?, 1) ON DUPLICATE KEY UPDATE version = version + 1', [name])
          await c.commit()
          return String(Number(version) + 1)
        } catch (e) {
          await c.rollback().catch(() => {})
          throw e
        } finally {
          c.release()
        }
      }),

    listUploads: (): Promise<string[]> => run(async () => (await rows('SELECT path FROM uploads ORDER BY id DESC')).map((r) => r.path as string)),

    addUpload: (path: string, bytes: Buffer): Promise<void> =>
      run(async () => {
        const c = await pool.getConnection()
        try {
          await c.beginTransaction()
          const mime = MIME[path.split('.').pop() as keyof typeof MIME]
          const [r] = await c.execute<ResultSetHeader>('INSERT INTO uploads (path, mime, size_bytes) VALUES (?, ?, ?)', [path, mime, bytes.length])
          for (let i = 0; i * PART < bytes.length; i++) await c.execute('INSERT INTO upload_parts (upload_id, part, data) VALUES (?, ?, ?)', [r.insertId, i, bytes.subarray(i * PART, (i + 1) * PART)])
          await c.commit()
        } catch (e) {
          await c.rollback().catch(() => {})
          throw e
        } finally {
          c.release()
        }
      }),

    getUpload: (path: string): Promise<{ mime: string; bytes: Buffer } | null> =>
      run(async () => {
        const [u] = await rows('SELECT id, mime FROM uploads WHERE path = ?', [path])
        if (!u) return null
        const parts = await rows('SELECT data FROM upload_parts WHERE upload_id = ? ORDER BY part', [u.id])
        return { mime: u.mime, bytes: Buffer.concat(parts.map((p) => p.data as Buffer)) }
      }),

    /** Creates missing tables. Used by `npm run db:setup`. */
    createTables: (sql: string): Promise<void> =>
      run(async () => {
        const statements = sql.replace(/^\s*--.*$/gm, '').split(';')
        for (const s of statements) if (s.trim()) await pool.query(s)
      }),

    close: () => pool.end(),
  }
  return store
}

export type Store = ReturnType<typeof mysqlStore>

let shared: Store | undefined
/** One connection pool per server instance. */
export const sharedStore = (env: Env): Store => (shared ??= mysqlStore(env))
