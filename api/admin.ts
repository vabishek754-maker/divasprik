import { handleAdmin } from '../server/admin-core.js'
import { sharedStore } from '../server/mysql-store.js'

/**
 * Admin panel endpoint. Set ADMIN_PASSWORD (at least 12 characters; changing it signs
 * everyone out) and the MYSQL_* settings from .env.example on the host, never as VITE_*.
 */
export const POST = (req: Request) =>
  handleAdmin(req, { password: process.env.ADMIN_PASSWORD, ip: req.headers.get('x-real-ip') ?? 'unknown', store: () => sharedStore(process.env) })
