import { useState, type FormEvent } from 'react'
import { ImagePlus } from 'lucide-react'
import type { PortfolioItem } from '../content/schema'
import { services } from '../data/services'
import { slugify } from './api'
import { Btn, CardPreview, Check, EditorLayout, Field, ImageDialog, ImageField, Panel, SaveBar, Switch, Thumb } from './ui'

export const newProject = (): PortfolioItem => ({
  slug: '', title: '', category: '', url: '', client: '', year: '', summary: '', overview: '',
  highlights: [], services: [], technologies: [], cover: null, gallery: [], published: true,
})

const lines = (s: string) => s.split('\n').map((l) => l.trim()).filter(Boolean)
const commas = (s: string) => s.split(',').map((l) => l.trim()).filter(Boolean)

interface Props {
  item: PortfolioItem
  isNew: boolean
  categories: string[]
  taken: string[]
  busy: boolean
  onSave: (item: PortfolioItem) => void
  onCancel: () => void
}

export function PortfolioEditor({ item, isNew, categories, taken, busy, onSave, onCancel }: Props) {
  const [p, setP] = useState(item)
  const [highlights, setHighlights] = useState(item.highlights.join('\n'))
  const [tech, setTech] = useState(item.technologies.join(', '))
  const [picking, setPicking] = useState(false)
  const set = <K extends keyof PortfolioItem>(k: K, v: PortfolioItem[K]) => setP((o) => ({ ...o, [k]: v }))
  const result: PortfolioItem = { ...p, highlights: lines(highlights), technologies: commas(tech) }
  const dirty = JSON.stringify(result) !== JSON.stringify(item)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    // The address is set once. Changing it later would break links people have shared.
    let slug = p.slug || slugify(p.title) || 'project'
    if (isNew) for (let n = 2, base = slug; taken.includes(slug); n++) slug = `${base}-${n}`
    const raw = p.url.trim()
    onSave({ ...result, slug, url: raw && !/^https?:\/\//i.test(raw) ? `https://${raw}` : raw })
  }

  return (
    <form onSubmit={submit}>
      <EditorLayout
        side={
          <>
            <Panel title="Visibility">
              <Switch label="Show on the website" hint="Turn off to keep it as a draft." checked={p.published} onChange={(v) => set('published', v)} />
            </Panel>
            <CardPreview image={p.cover?.src} category={p.category} title={p.title} summary={p.summary} />
          </>
        }
      >
        <Panel title="The basics">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Project name" required value={p.title} onChange={(v) => set('title', v)} />
            <Field label="Category" required list={categories} placeholder="Website, Business Software…" value={p.category} onChange={(v) => set('category', v)} />
            <Field className="sm:col-span-2" label="Website link" placeholder="https://example.com" value={p.url} onChange={(v) => set('url', v)} />
            <Field className="sm:col-span-2" label="Short summary" required rows={3} hint={`Shown on the card and in Google. ${p.summary.length} of 320 characters.`} value={p.summary} onChange={(v) => set('summary', v.slice(0, 320))} />
          </div>
        </Panel>

        <Panel title="Images">
        <ImageField label="Main image (a screenshot of the website works best)" value={p.cover} onChange={(v) => set('cover', v)} />
        <p className="mt-7 mb-2 text-sm font-semibold">More screenshots</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {p.gallery.map((g, i) => (
            <div key={g.src} className="space-y-3">
              <Thumb src={g.src} className="aspect-[16/10] w-full rounded-2xl border border-line object-top" />
              <Field label="What it shows" value={g.alt} onChange={(alt) => set('gallery', p.gallery.map((x, j) => (j === i ? { ...x, alt } : x)))} />
              <Btn tone="danger" onClick={() => set('gallery', p.gallery.filter((_, j) => j !== i))}>
                Remove
              </Btn>
            </div>
          ))}
          {p.gallery.length < 16 && (
            <button type="button" onClick={() => setPicking(true)} className="flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink/20 text-sm font-semibold text-muted hover:border-magenta hover:text-magenta">
              <ImagePlus className="h-6 w-6" aria-hidden />
              Add screenshot
            </button>
          )}
        </div>
        {picking && (
          <ImageDialog
            onClose={() => setPicking(false)}
            onPick={(src) => {
              if (!p.gallery.some((g) => g.src === src)) set('gallery', [...p.gallery, { src, alt: '' }])
              setPicking(false)
            }}
          />
        )}
        </Panel>

        <Panel title="Project page" hint="Extra details for the project's own page. Fill in what you have.">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field className="sm:col-span-2" label="About the project" rows={6} hint="Leave an empty line between paragraphs." value={p.overview} onChange={(v) => set('overview', v)} />
            <Field className="sm:col-span-2" label="Highlights" rows={4} hint="One per line." value={highlights} onChange={setHighlights} />
            <Field className="sm:col-span-2" label="Technologies" hint="Separate with commas, for example: React, Flutter, AWS" value={tech} onChange={setTech} />
            <Field label="Client" value={p.client} onChange={(v) => set('client', v)} />
            <Field label="Year" placeholder="2026" value={p.year} onChange={(v) => set('year', v)} />
          </div>
        <fieldset className="mt-6">
          <legend className="mb-3 text-sm font-semibold">Services used</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((s) => (
              <Check
                key={s.id}
                label={s.title}
                checked={p.services.includes(s.title)}
                onChange={(on) => set('services', services.map((x) => x.title).filter((x) => (x === s.title ? on : p.services.includes(x))))}
              />
            ))}
          </div>
        </fieldset>
        </Panel>
      </EditorLayout>
      <SaveBar busy={busy} dirty={dirty} onCancel={onCancel} label="Save project" />
    </form>
  )
}
