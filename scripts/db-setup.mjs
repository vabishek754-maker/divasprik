/**
 * Prepares the MySQL database named in .env.local (or the environment):
 *  1. creates the tables that are missing (database/schema.sql)
 *  2. fills an empty database with the starting content in src/content and public/uploads
 * Safe to run again: it never changes content that is already there.
 * Usage: npm run db:setup
 */
import { createServer, loadEnv } from 'vite'
import { readdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const env = loadEnv('development', root, 'MYSQL_')
const vite = await createServer({ root, configFile: false, cacheDir: join(root, 'node_modules/.vite-postbuild'), optimizeDeps: { noDiscovery: true }, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
let store
try {
  const { mysqlStore } = await vite.ssrLoadModule('/server/mysql-store.ts')
  const { collections } = await vite.ssrLoadModule('/src/content/schema.ts')
  store = mysqlStore(env)
  await store.createTables(await readFile(join(root, 'database/schema.sql'), 'utf8'))
  console.log(`✓ Tables are ready in "${env.MYSQL_DATABASE}"`)

  const have = new Set(await store.listUploads())
  for (const f of await readdir(join(root, 'public/uploads')).catch(() => [])) {
    const path = `/uploads/${f}`
    if (have.has(path) || !/^[a-z0-9][a-z0-9-]*\.(webp|jpg|png)$/.test(f)) continue
    await store.addUpload(path, await readFile(join(root, 'public/uploads', f)))
    console.log(`✓ Added image ${f}`)
  }
  for (const name of Object.keys(collections)) {
    if ((await store.read(name)).version !== '0') {
      console.log(`- ${name}: already has content, left as it is`)
      continue
    }
    const data = collections[name].parse(JSON.parse(await readFile(join(root, `src/content/${name}.json`), 'utf8')))
    await store.save(name, data, '0')
    console.log(`✓ Added starting content: ${name}`)
  }
} catch (e) {
  console.error(`✗ ${e.message}`)
  process.exitCode = 1
} finally {
  await store?.close()
  await vite.close()
}
