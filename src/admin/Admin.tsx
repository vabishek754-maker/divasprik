import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, BriefcaseBusiness, CircleAlert, CircleCheck, ExternalLink, Eye, EyeOff, Images, LayoutDashboard, LogOut, Newspaper, Plus } from 'lucide-react'
import { SEO } from '../seo/SEO'
import { routeMeta } from '../seo/routeMeta'
import { Logo } from '../components/common/Logo'
import type { AdminBlogPost, CollectionData, CollectionName, PortfolioItem } from '../content/schema'
import { api, ApiError, prepareImage, type LoadResult } from './api'
import { Btn, ConfirmDialog, inputCls, MediaContext, UnsavedContext, type Media, type Question } from './ui'
import { Dashboard } from './Dashboard'
import { ItemGrid, type Row } from './ItemGrid'
import { newProject, PortfolioEditor } from './PortfolioEditor'
import { BlogEditor, newPost } from './BlogEditor'
import { SiteImages } from './SiteImages'

type Section = 'home' | CollectionName

const sections = [
  { id: 'home', label: 'Dashboard', title: 'What would you like to do?', text: '', icon: LayoutDashboard },
  { id: 'portfolio', label: 'Portfolio', title: 'Portfolio', text: 'The websites and apps on your Portfolio page, in the order visitors see them.', icon: BriefcaseBusiness },
  { id: 'blogs', label: 'Blogs', title: 'Blogs', text: 'The articles on your Blogs page.', icon: Newspaper },
  { id: 'images', label: 'Site images', title: 'Site images', text: 'Every photo on the website. Pick a page, then change the photo you want.', icon: Images },
] as const

function Login({ onDone, note }: { onDone: () => void; note: string }) {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(note)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api('login', { password })
      onDone()
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }
  return (
    <main className="flex min-h-[100svh] items-center justify-center px-5 py-12">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-line bg-white p-8 sm:p-10">
        <Logo />
        <h1 className="t-h3 mt-8">Sign in</h1>
        <p className="mt-1 mb-6 text-muted">Manage your portfolio, articles and photos.</p>
        <label htmlFor="admin-password" className="mb-1.5 block text-sm font-semibold">
          Password
        </label>
        <div className="relative">
          <input id="admin-password" type={show ? 'text' : 'password'} required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputCls} !pr-12`} />
          <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-magenta">
            {show ? <EyeOff className="h-5 w-5" aria-hidden /> : <Eye className="h-5 w-5" aria-hidden />}
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-blush px-4 py-3 text-sm text-[#8c1450]">
            {error}
          </p>
        )}
        <Btn tone="primary" type="submit" disabled={busy} className="mt-6 w-full">
          {busy ? 'Signing in…' : 'Sign in'}
        </Btn>
      </form>
    </main>
  )
}

export default function Admin() {
  const [state, setState] = useState<LoadResult | null>(null)
  const [login, setLogin] = useState<string | null>(null)
  // Kept in the address so a refresh stays on the same section
  const [params, setParams] = useSearchParams()
  const section: Section = sections.find((x) => x.id === params.get('section'))?.id ?? 'home'
  /** Index being edited, 'new', or null for the list */
  const [editing, setEditing] = useState<number | 'new' | null>(null)
  const [question, setQuestion] = useState<Question | null>(null)
  const unsaved = useRef(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null)

  const load = useCallback(async () => {
    try {
      setState(await api<LoadResult>('load'))
      setLogin(null)
    } catch (e) {
      const err = e as ApiError
      setLogin(err.status === 401 ? '' : err.message)
    }
  }, [])
  useEffect(() => {
    void load()
  }, [load])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [section, editing])
  useEffect(() => {
    if (!notice?.ok) return
    const t = window.setTimeout(() => setNotice(null), 7000)
    return () => window.clearTimeout(t)
  }, [notice])

  const media = useMemo<Media>(
    () => ({
      uploads: state?.uploads ?? [],
      upload: async (file) => {
        const { path } = await api<{ path: string }>('upload', { name: file.name, data: await prepareImage(file) })
        setState((s) => s && { ...s, uploads: [path, ...s.uploads] })
        return path
      },
    }),
    [state?.uploads],
  )

  async function save<K extends CollectionName>(name: K, data: CollectionData[K]): Promise<boolean> {
    if (!state) return false
    setBusy(true)
    setNotice(null)
    try {
      const r = await api<{ data: CollectionData[K]; version: string }>('save', {
        collection: name,
        data,
        version: state.collections[name].version,
      })
      setState((s) => s && { ...s, collections: { ...s.collections, [name]: { data: r.data, version: r.version } } })
      setNotice({ ok: true, text: 'Saved. Refresh the website to see it.' })
      return true
    } catch (e) {
      const err = e as ApiError
      setNotice({ ok: false, text: err.status === 401 ? 'You were signed out. Open the admin panel in a new tab, sign in, then save again here.' : err.message })
      return false
    } finally {
      setBusy(false)
    }
  }

  const seo = <SEO title={routeMeta.admin.title} description={routeMeta.admin.description} path="/admin" noindex />
  if (login !== null) return <>{seo}<Login note={login} onDone={load} /></>
  if (!state) return <>{seo}<p role="status" className="p-10 text-center text-muted">Loading…</p></>

  const items = state.collections.portfolio.data.items
  const posts = state.collections.blogs.data.posts
  const list: (PortfolioItem | AdminBlogPost)[] = section === 'blogs' ? posts : items
  const saveList = (next: typeof list) => (section === 'blogs' ? save('blogs', { posts: next as AdminBlogPost[] }) : save('portfolio', { items: next as PortfolioItem[] }))
  const saveOne = async (v: PortfolioItem | AdminBlogPost) => {
    if (await saveList(editing === 'new' ? [v, ...list] : list.map((x, i) => (i === editing ? v : x)))) setEditing(null)
  }
  /** Runs the step now, or after asking if something is not saved. */
  const leave = (run: () => void) => {
    if (unsaved.current) setQuestion({ title: 'Leave without saving?', text: 'The changes you made here will be lost.', yes: 'Leave without saving', run })
    else run()
  }
  const open = (to: Section, edit: number | 'new' | null = null) =>
    leave(() => {
      setEditing(edit)
      setParams(to === 'home' ? {} : { section: to }, { replace: true })
    })
  const signOut = () =>
    leave(async () => {
      await api('logout').catch(() => {})
      setState(null)
      setEditing(null)
      setLogin('')
    })

  const noun = section === 'blogs' ? 'article' : 'project'
  const projectRows: Row[] = items.map((x) => ({ slug: x.slug, title: x.title, detail: x.category, image: x.cover?.src, published: x.published, href: `/portfolio/${x.slug}` }))
  const articleRows: Row[] = posts.map((x) => ({
    slug: x.slug,
    title: x.title,
    detail: `${x.category} · ${new Date(`${x.date}T00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`,
    image: x.cover,
    published: x.published,
    href: `/blogs/${x.slug}`,
  }))
  const editor = {
    isNew: editing === 'new',
    categories: Array.from(new Set(list.map((x) => x.category))),
    taken: list.map((x) => x.slug),
    busy,
    onCancel: () => leave(() => setEditing(null)),
  }
  const now = sections.find((x) => x.id === section)!
  const side = 'flex h-12 w-full items-center gap-3 rounded-xl px-4 text-[0.95rem] font-semibold transition-colors'
  const round = 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-line hover:text-magenta'

  return (
    <MediaContext.Provider value={media}>
      <UnsavedContext.Provider value={unsaved}>
        {seo}
        <div className="min-h-[100svh] lg:pl-64">
          {/* Computer: menu on the left */}
          <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col overflow-y-auto border-r border-line bg-white p-4 lg:flex">
            <div inert className="px-2 pt-2 pb-7">
              <Logo withTagline={false} />
            </div>
            <nav aria-label="Admin sections" className="space-y-1">
              {sections.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-current={t.id === section ? 'page' : undefined}
                  onClick={() => open(t.id)}
                  className={`${side} ${t.id === section ? 'bg-violet text-white' : 'text-ink hover:bg-lavender'}`}
                >
                  <t.icon className="h-5 w-5" aria-hidden />
                  {t.label}
                </button>
              ))}
            </nav>
            <div className="mt-auto space-y-1 border-t border-line pt-4">
              <a href="/" target="_blank" rel="noopener" className={`${side} text-ink hover:bg-lavender`}>
                <ExternalLink className="h-5 w-5" aria-hidden />
                View website
              </a>
              <button type="button" onClick={signOut} className={`${side} text-ink hover:bg-lavender`}>
                <LogOut className="h-5 w-5" aria-hidden />
                Sign out
              </button>
            </div>
          </aside>

          {/* Phone and tablet: bar at the top, menu at the bottom */}
          <header className="flex items-center justify-between border-b border-line bg-white px-5 py-3 sm:px-8 lg:hidden">
            <div inert>
              <Logo withTagline={false} />
            </div>
            <div className="flex gap-2">
              <a href="/" target="_blank" rel="noopener" aria-label="View website" className={round}>
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
              <button type="button" onClick={signOut} aria-label="Sign out" className={round}>
                <LogOut className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </header>
          {editing === null && (
            <nav aria-label="Admin sections" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
              {sections.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-current={t.id === section ? 'page' : undefined}
                  onClick={() => open(t.id)}
                  className={`flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold ${t.id === section ? 'text-magenta' : 'text-muted'}`}
                >
                  <t.icon className="h-5 w-5" aria-hidden />
                  {t.label}
                </button>
              ))}
            </nav>
          )}

          <div aria-live="polite">
            {notice && (
              <p
                role={notice.ok ? 'status' : 'alert'}
                className={`fixed inset-x-5 top-5 z-50 mx-auto flex w-fit max-w-xl items-center gap-3 rounded-2xl px-5 py-4 font-semibold shadow-[var(--shadow-lift)] ${notice.ok ? 'bg-violet text-white' : 'border border-[#e0558f] bg-blush text-[#8c1450]'}`}
              >
                {notice.ok ? <CircleCheck className="h-5 w-5 shrink-0" aria-hidden /> : <CircleAlert className="h-5 w-5 shrink-0" aria-hidden />}
                {notice.text}
              </p>
            )}
          </div>

          <main className={`mx-auto max-w-6xl px-5 pt-6 sm:px-8 sm:pt-8 ${editing === null ? 'pb-28 lg:pb-12' : ''}`}>
            {editing !== null && (
              <button type="button" onClick={editor.onCancel} className="-mt-2 mb-1 inline-flex h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-magenta">
                <ArrowLeft className="h-4 w-4" aria-hidden />
                All {noun}s
              </button>
            )}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <h1 className="t-h2 !text-[clamp(1.5rem,1.3rem+0.8vw,2rem)] break-words">{editing === null ? now.title : editing === 'new' ? `New ${noun}` : `Edit ${list[editing].title}`}</h1>
                {editing === null && now.text && <p className="mt-1 text-muted">{now.text}</p>}
              </div>
              {editing === null && (section === 'portfolio' || section === 'blogs') && list.length > 0 && (
                <Btn tone="primary" onClick={() => setEditing('new')}>
                  <Plus className="h-4 w-4" aria-hidden />
                  Add {noun}
                </Btn>
              )}
            </div>

            {section === 'home' ? (
              <Dashboard projects={projectRows} articles={articleRows} onAdd={(t) => open(t, 'new')} onOpen={open} onEdit={open} />
            ) : section === 'images' ? (
              <SiteImages overrides={state.collections.images.data.overrides} busy={busy} onSave={(overrides) => save('images', { overrides })} />
            ) : editing === null ? (
              <ItemGrid
                key={section}
                noun={noun}
                busy={busy}
                rows={section === 'blogs' ? articleRows : projectRows}
                onAdd={() => setEditing('new')}
                onEdit={setEditing}
                onDelete={(i) =>
                  setQuestion({
                    title: `Delete “${list[i].title}”?`,
                    text: 'This removes it from the website.',
                    yes: `Delete ${noun}`,
                    run: () => void saveList(list.filter((_, j) => j !== i)),
                  })
                }
                onMove={
                  section === 'portfolio'
                    ? (i, by) => {
                        const next = [...list]
                        ;[next[i], next[i + by]] = [next[i + by], next[i]]
                        void saveList(next)
                      }
                    : undefined
                }
              />
            ) : section === 'portfolio' ? (
              <PortfolioEditor {...editor} item={editing === 'new' ? draftProject : items[editing]} onSave={saveOne} />
            ) : (
              <BlogEditor {...editor} post={editing === 'new' ? draftPost : posts[editing]} onSave={saveOne} />
            )}
          </main>
        </div>
        {question && <ConfirmDialog question={question} onClose={() => setQuestion(null)} />}
      </UnsavedContext.Provider>
    </MediaContext.Provider>
  )
}

const draftProject = newProject()
const draftPost = newPost()
