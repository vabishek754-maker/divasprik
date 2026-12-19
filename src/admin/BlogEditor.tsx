import { useMemo, useRef, useState, type FormEvent } from 'react'
import { Bold, Heading2, Heading3, ImagePlus, Link2, List, Quote } from 'lucide-react'
import type { AdminBlogPost } from '../content/schema'
import { blocksToText, RenderBlock, textToBlocks } from '../lib/blogText'
import { slugify } from './api'
import { Btn, CardPreview, EditorLayout, Field, ImageDialog, ImageField, inputCls, Panel, SaveBar, Switch } from './ui'

const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const newPost = (): AdminBlogPost => ({
  slug: '', title: '', excerpt: '', category: '', date: today(), art: Math.floor(Math.random() * 1000), content: [], published: false,
})

interface Props {
  post: AdminBlogPost
  isNew: boolean
  categories: string[]
  taken: string[]
  busy: boolean
  onSave: (post: AdminBlogPost) => void
  onCancel: () => void
}

export function BlogEditor({ post, isNew, categories, taken, busy, onSave, onCancel }: Props) {
  const [p, setP] = useState(post)
  const original = useMemo(() => blocksToText(post.content), [post])
  const [body, setBody] = useState(original)
  const [preview, setPreview] = useState(false)
  const [picking, setPicking] = useState(false)
  const area = useRef<HTMLTextAreaElement>(null)
  const set = <K extends keyof AdminBlogPost>(k: K, v: AdminBlogPost[K]) => setP((o) => ({ ...o, [k]: v }))
  const dirty = body !== original || JSON.stringify(p) !== JSON.stringify(post)

  /** Wrap the selection (bold, link) or start a new line with a mark (headings, lists). */
  const insert = (before: string, after = '', ownLine = false) => {
    const el = area.current
    if (!el) return
    const { selectionStart: a, selectionEnd: b } = el
    const picked = body.slice(a, b)
    const lead = ownLine && a > 0 ? (body.slice(0, a).endsWith('\n\n') ? '' : body[a - 1] === '\n' ? '\n' : '\n\n') : ''
    const text = `${lead}${before}${picked}${after}`
    setBody(body.slice(0, a) + text + body.slice(b))
    requestAnimationFrame(() => {
      el.focus()
      const at = a + text.length - (picked ? 0 : after.length)
      el.setSelectionRange(at, at)
    })
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    let slug = p.slug || slugify(p.title) || 'article'
    if (isNew) for (let n = 2, base = slug; taken.includes(slug); n++) slug = `${base}-${n}`
    onSave({ ...p, slug, content: textToBlocks(body), ...(isNew || !post.published ? {} : { updated: today() }) })
  }

  const tools = [
    { label: 'Heading', icon: Heading2, run: () => insert('## ', '', true) },
    { label: 'Small heading', icon: Heading3, run: () => insert('### ', '', true) },
    { label: 'Bold', icon: Bold, run: () => insert('**', '**') },
    { label: 'List', icon: List, run: () => insert('- ', '', true) },
    { label: 'Quote', icon: Quote, run: () => insert('> ', '', true) },
    { label: 'Link', icon: Link2, run: () => insert('[', '](https://)') },
    { label: 'Image', icon: ImagePlus, run: () => setPicking(true) },
  ]

  return (
    <form onSubmit={submit}>
      <EditorLayout
        side={
          <>
            <Panel title="Visibility">
              <div className="space-y-5">
                <Switch label="Show on the website" hint="Leave off to keep it as a draft." checked={p.published} onChange={(v) => set('published', v)} />
                <Switch label="Featured article" hint="Shown large at the top of the Blogs page." checked={!!p.featured} onChange={(v) => setP(({ featured: _old, ...o }) => (v ? { ...o, featured: true } : o))} />
              </div>
            </Panel>
            <CardPreview image={p.cover} category={p.category} title={p.title} summary={p.excerpt} />
          </>
        }
      >
        <Panel title="The basics">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field className="sm:col-span-2" label="Title" required value={p.title} onChange={(v) => set('title', v)} />
            <Field className="sm:col-span-2" label="Short summary" required rows={3} hint={`Shown on the card and in Google. ${p.excerpt.length} of 320 characters.`} value={p.excerpt} onChange={(v) => set('excerpt', v.slice(0, 320))} />
            <Field label="Category" required list={categories} placeholder="Artificial Intelligence" value={p.category} onChange={(v) => set('category', v)} />
            <Field label="Date" type="date" required value={p.date} onChange={(v) => set('date', v)} />
            <Field label="Author" value={p.author?.name ?? ''} onChange={(v) => setP(({ author, ...o }) => (v ? { ...o, author: { ...author, name: v } } : o))} />
          </div>
        </Panel>

        <Panel title="Cover image">
          <ImageField
            label="Shown on the card and at the top of the article"
            withAlt={false}
            value={p.cover ? { src: p.cover, alt: '' } : null}
            onChange={(v) => setP(({ cover: _old, ...o }) => (v ? { ...o, cover: v.src } : o))}
          />
        </Panel>

        <Panel title="Article">
        <div className="flex flex-wrap items-center gap-1.5">
          {!preview &&
            tools.map((t) => (
              <button key={t.label} type="button" onClick={t.run} className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-3.5 text-sm font-semibold hover:border-magenta hover:text-magenta">
                <t.icon className="h-4 w-4" aria-hidden />
                {t.label}
              </button>
            ))}
          <Btn className="ml-auto" aria-pressed={preview} onClick={() => setPreview(!preview)}>
            {preview ? 'Back to writing' : 'Preview'}
          </Btn>
        </div>
        {preview ? (
          <div className="prose-article mt-5 min-h-[24rem] max-w-3xl rounded-2xl border border-line p-6 sm:p-10">
            {textToBlocks(body).map((b, i) => (
              <RenderBlock key={i} b={b} />
            ))}
          </div>
        ) : (
          <textarea
            ref={area}
            required
            rows={20}
            aria-label="Article text"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={'Write your article here.\n\nLeave an empty line to start a new paragraph.'}
            className={`${inputCls} mt-5 leading-relaxed`}
          />
        )}
        {picking && (
          <ImageDialog
            onClose={() => setPicking(false)}
            onPick={(src) => {
              setPicking(false)
              insert(`![Describe the image](${src})\n\n`, '', true)
            }}
          />
        )}
        </Panel>
      </EditorLayout>
      <SaveBar busy={busy} dirty={dirty} onCancel={onCancel} label="Save article" />
    </form>
  )
}
