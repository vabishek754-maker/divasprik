import { sharedStore } from '../server/mysql-store.js'
import { serveUpload } from '../server/site.js'

/** Served at /uploads/<file> (see vercel.json). */
export const GET = (req: Request) => serveUpload(() => sharedStore(process.env), new URL(req.url).searchParams.get('file') ?? '')
