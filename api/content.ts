import { sharedStore } from '../server/mysql-store.js'
import { serveContent } from '../server/site.js'

export const GET = () => serveContent(() => sharedStore(process.env))
