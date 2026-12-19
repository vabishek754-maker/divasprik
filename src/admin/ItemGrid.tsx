import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, ImageOff, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { Btn, Chips, inputCls, StatusPill, Thumb } from './ui'

export interface Row {
  slug: string
  title: string
  detail: string
  image?: string
  published: boolean
  /** Page on the website */
  href: string
}

interface Props {
  rows: Row[]
  noun: string
  busy: boolean
  onAdd: () => void
  onEdit: (i: number) => void
  onDelete: (i: number) => void
  /** Given when the order on the website can be changed */
  onMove?: (i: number, by: 1 | -1) => void
}

const filters = ['All', 'On website', 'Drafts'] as const
type Filter = (typeof filters)[number]

const iconBtn =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-magenta hover:text-magenta disabled:cursor-not-allowed disabled:opacity-35'

export function ItemGrid({ rows, noun, busy, onAdd, onEdit, onDelete, onMove }: Props) {
  const [filter, setFilter] = useState<Filter>('All')
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = rows
    .map((r, i) => ({ r, i }))
    .filter(({ r }) => (filter === 'All' || r.published === (filter === 'On website')) && `${r.title} ${r.detail}`.toLowerCase().includes(q))
  const whole = filter === 'All' && !q

  if (!rows.length)
    return (
      <div className="rounded-2xl border border-line bg-white px-6 py-16 text-center">
        <p className="t-h3">No {noun}s yet</p>
        <p className="mt-2 mb-6 text-muted">Your {noun}s will be listed here.</p>
        <Btn tone="primary" onClick={onAdd}>
          <Plus className="h-4 w-4" aria-hidden />
          Add your first {noun}
        </Btn>
      </div>
    )

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Chips label={`Filter ${noun}s`} options={filters} value={filter} onChange={setFilter} />
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" aria-label={`Search ${noun}s`} placeholder={`Search ${noun}s`} value={query} onChange={(e) => setQuery(e.target.value)} className={`${inputCls} !py-2.5 !pl-11`} />
        </div>
      </div>
      {shown.length === 0 && <p className="rounded-2xl border border-line bg-white px-6 py-14 text-center text-muted">Nothing matches. Try another word or choose All.</p>}
      <ul className="grid gap-5 sm:grid-cols-2 min-[75rem]:grid-cols-3">
        {shown.map(({ r, i }) => (
          <li key={r.slug} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
            {/* Same action as the Edit button, for people who click the picture */}
            <button type="button" tabIndex={-1} aria-hidden onClick={() => onEdit(i)} className="block w-full">
              {r.image ? (
                <Thumb src={r.image} className="aspect-[16/10] w-full object-top" />
              ) : (
                <span className="flex aspect-[16/10] w-full items-center justify-center gap-2 bg-lavender text-sm text-muted">
                  <ImageOff className="h-5 w-5" aria-hidden />
                  No image
                </span>
              )}
            </button>
            <div className="flex flex-1 flex-col border-t border-line p-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="min-w-0 text-lg leading-snug font-semibold break-words text-ink">{r.title}</h2>
                <StatusPill live={r.published} />
              </div>
              <p className="mt-1 mb-5 text-sm text-muted">{r.detail}</p>
              <div className="mt-auto flex items-center gap-2">
                <Btn aria-label={`Edit ${r.title}`} onClick={() => onEdit(i)} className="flex-1">
                  <Pencil className="h-4 w-4" aria-hidden />
                  Edit
                </Btn>
                {r.published && (
                  <a href={r.href} target="_blank" rel="noopener" title="See it on the website" aria-label={`See ${r.title} on the website (opens in a new tab)`} className={iconBtn}>
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                )}
                <button type="button" title="Delete" disabled={busy} aria-label={`Delete ${r.title}`} onClick={() => onDelete(i)} className={iconBtn}>
                  <Trash2 className="h-4 w-4" aria-hidden />
                </button>
              </div>
              {onMove && whole && rows.length > 1 && (
                <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-sm text-muted">
                    Position {i + 1} of {rows.length}
                  </span>
                  <span className="flex gap-2">
                    <button type="button" title="Show earlier" aria-label={`Move ${r.title} earlier`} disabled={busy || i === 0} onClick={() => onMove(i, -1)} className={iconBtn}>
                      <ArrowLeft className="h-4 w-4" aria-hidden />
                    </button>
                    <button type="button" title="Show later" aria-label={`Move ${r.title} later`} disabled={busy || i === rows.length - 1} onClick={() => onMove(i, 1)} className={iconBtn}>
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </button>
                  </span>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
