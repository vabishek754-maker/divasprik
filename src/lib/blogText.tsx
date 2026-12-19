import type { ReactNode } from 'react'
import type { Block } from '../data/blogs'

/**
 * The admin writes articles as plain text with a few simple marks, and the site
 * stores them as blocks:
 *   ## Heading   ### Small heading   - List item   > Quote   ![description](/uploads/x.webp)
 * Inside text: **bold** and [link text](https://example.com)
 */
const toId = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'section'

export function textToBlocks(text: string): Block[] {
  const out: Block[] = []
  const used = new Map<string, number>()
  const heading = (type: 'h2' | 'h3', t: string) => {
    const base = toId(t)
    const n = used.get(base) ?? 0
    used.set(base, n + 1)
    out.push({ type, text: t, id: n ? `${base}-${n + 1}` : base })
  }
  let open = false // false after an empty line, so the next line starts a new block
  for (const raw of text.replace(/\r/g, '').split('\n')) {
    const line = raw.trim()
    const last = open ? out.at(-1) : undefined
    const img = line.match(/^!\[([^\]]*)\]\((\S+)\)$/)
    open = line !== ''
    if (!line) continue
    if (line.startsWith('### ')) heading('h3', line.slice(4).trim())
    else if (line.startsWith('## ')) heading('h2', line.slice(3).trim())
    else if (img) out.push({ type: 'img', alt: img[1], src: img[2] })
    else if (/^[-*] /.test(line)) {
      const item = line.slice(2).trim()
      if (last?.type === 'ul') last.items.push(item)
      else out.push({ type: 'ul', items: [item] })
    } else if (line.startsWith('> ')) {
      const quote = line.slice(2).trim()
      if (last?.type === 'quote') last.text += ` ${quote}`
      else out.push({ type: 'quote', text: quote })
    } else if (last?.type === 'p') last.text += `\n${line}`
    else out.push({ type: 'p', text: line })
  }
  return out
}

export const blocksToText = (blocks: Block[]) =>
  blocks
    .map((b) => {
      switch (b.type) {
        case 'h2':
          return `## ${b.text}`
        case 'h3':
          return `### ${b.text}`
        case 'ul':
          return b.items.map((i) => `- ${i}`).join('\n')
        case 'quote':
          return `> ${b.text}`
        case 'img':
          return `![${b.alt}](${b.src})`
        default:
          return b.text
      }
    })
    .join('\n\n')

/** Renders **bold** and [links](https://…). Everything else stays plain text, so it is always safe. */
export function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|\/)[^\s)]+\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((\S+)\)$/)
    if (link) {
      const external = /^https?:/.test(link[2])
      return (
        <a key={i} href={link[2]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {link[1]}
        </a>
      )
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>
    return part
  })
}

export function RenderBlock({ b }: { b: Block }) {
  switch (b.type) {
    case 'h2':
      return <h2 id={b.id}>{b.text}</h2>
    case 'h3':
      return <h3 id={b.id}>{b.text}</h3>
    case 'ul':
      return (
        <ul>
          {b.items.map((it, i) => (
            <li key={i}>{inline(it)}</li>
          ))}
        </ul>
      )
    case 'quote':
      return <blockquote>{inline(b.text)}</blockquote>
    case 'img':
      return <img src={b.src} alt={b.alt} loading="lazy" decoding="async" className="my-8 h-auto w-full rounded-3xl" />
    default:
      return <p className="whitespace-pre-line">{inline(b.text)}</p>
  }
}
