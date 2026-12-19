import { FileText, FolderPlus, Images, type LucideIcon } from 'lucide-react'
import type { CollectionName } from '../content/schema'
import type { Row } from './ItemGrid'
import { Btn, Panel, StatusPill, Thumb } from './ui'

interface Props {
  projects: Row[]
  articles: Row[]
  onAdd: (tab: 'portfolio' | 'blogs') => void
  onOpen: (tab: CollectionName) => void
  onEdit: (tab: 'portfolio' | 'blogs', index: number) => void
}

/** First screen: the three jobs people come here for, then what is on the website now. */
export function Dashboard({ projects, articles, onAdd, onOpen, onEdit }: Props) {
  const actions: { icon: LucideIcon; title: string; text: string; run: () => void }[] = [
    { icon: FolderPlus, title: 'Add a project', text: 'Show a website or app you have built.', run: () => onAdd('portfolio') },
    { icon: FileText, title: 'Write an article', text: 'Publish news or advice on the Blogs page.', run: () => onAdd('blogs') },
    { icon: Images, title: 'Change a photo', text: 'Replace any picture on the website.', run: () => onOpen('images') },
  ]
  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        {actions.map((a) => (
          <button key={a.title} type="button" onClick={a.run} className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 text-left transition-colors hover:border-magenta md:flex-col md:items-start md:p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blush text-magenta transition-colors group-hover:bg-magenta group-hover:text-white">
              <a.icon className="h-6 w-6" aria-hidden />
            </span>
            <span className="block md:mt-1">
              <span className="block text-lg font-semibold text-ink">{a.title}</span>
              <span className="mt-1 block text-sm text-muted">{a.text}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="mt-6 grid items-start gap-6 min-[75rem]:grid-cols-2">
        <Recent title="Projects" rows={projects} empty="No projects yet." add="Add a project" onAdd={() => onAdd('portfolio')} onAll={() => onOpen('portfolio')} onEdit={(i) => onEdit('portfolio', i)} />
        <Recent title="Articles" rows={articles} empty="No articles yet." add="Write your first article" onAdd={() => onAdd('blogs')} onAll={() => onOpen('blogs')} onEdit={(i) => onEdit('blogs', i)} />
      </div>
    </>
  )
}

interface RecentProps {
  title: string
  rows: Row[]
  empty: string
  add: string
  onAdd: () => void
  onAll: () => void
  onEdit: (i: number) => void
}

function Recent({ title, rows, empty, add, onAdd, onAll, onEdit }: RecentProps) {
  return (
    <Panel
      title={title}
      action={
        rows.length > 0 && (
          <button type="button" onClick={onAll} aria-label={`See all ${title.toLowerCase()}`} className="h-11 px-2 text-sm font-semibold text-magenta hover:text-violet">
            See all
          </button>
        )
      }
    >
      {rows.length === 0 ? (
        <div className="rounded-xl bg-lavender px-6 py-8 text-center">
          <p className="mb-4 text-muted">{empty}</p>
          <Btn onClick={onAdd}>{add}</Btn>
        </div>
      ) : (
        <ul className="divide-y divide-line">
          {rows.slice(0, 4).map((r, i) => (
            <li key={r.slug}>
              <button type="button" onClick={() => onEdit(i)} aria-label={`Edit ${r.title}`} className="group flex w-full items-center gap-4 py-3 text-left">
                {r.image ? <Thumb src={r.image} className="aspect-[16/10] w-20 shrink-0 rounded-lg border border-line object-top" /> : <span className="aspect-[16/10] w-20 shrink-0 rounded-lg bg-lavender" />}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-ink group-hover:text-magenta">{r.title}</span>
                  <span className="block truncate text-sm text-muted">{r.detail}</span>
                </span>
                <StatusPill live={r.published} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  )
}
