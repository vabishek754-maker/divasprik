/**
 * Static internal-link check: finds every internal `to="..."` / `href="/..."`
 * in src/ and verifies that it resolves to a known route. Hash targets must
 * exist as an id somewhere in the source.
 * Usage: npm run lint:links
 */
import { readdir, readFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src')
const files = []
async function walk(d) {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = join(d, e.name)
    if (e.isDirectory()) await walk(p)
    else if (/\.(tsx?|ts)$/.test(e.name)) files.push(p)
  }
}
await walk(root)

const routes = [/^\/$/, /^\/about$/, /^\/products$/, /^\/products\/[\w-]+$/, /^\/portfolio$/, /^\/portfolio\/[\w-]+$/, /^\/blogs$/, /^\/blogs\/[\w-]+$/, /^\/contact$/, /^\/privacy-policy$/, /^\/terms$/]
const sources = await Promise.all(files.map(async (f) => ({ f, s: await readFile(f, 'utf8') })))
const ids = new Set()
for (const { s } of sources) {
  for (const m of s.matchAll(/\bid[=:]\s*["'`]([\w-]+)["'`]/g)) ids.add(m[1])
  for (const m of s.matchAll(/\bid:\s*'([\w-]+)'/g)) ids.add(m[1])
}

let bad = 0
let checked = 0
for (const { f, s } of sources) {
  for (const m of s.matchAll(/(?:\bto|\bhref)=["'{`]+(\/[^"'`}\s]*)/g)) {
    const raw = m[1]
    if (raw.includes('${')) continue // dynamic slug, covered by the route patterns
    checked++
    const [pathAndQuery, hash] = raw.split('#')
    const path = pathAndQuery.split('?')[0]
    if (!routes.some((r) => r.test(path))) {
      bad++
      console.log(`✗ unknown route ${raw}  (${f.replace(root, 'src')})`)
    } else if (hash && !ids.has(hash)) {
      bad++
      console.log(`✗ missing anchor #${hash}  (${f.replace(root, 'src')})`)
    }
  }
}
console.log(bad ? `\n${bad} broken internal link(s) out of ${checked}` : `✓ ${checked} internal links OK`)
process.exit(bad ? 1 : 0)
