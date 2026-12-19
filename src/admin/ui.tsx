import { createContext, useContext, useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type ReactNode, type RefObject } from 'react'
import { ImagePlus, Upload, X } from 'lucide-react'
import type { ImageRef } from '../content/schema'

export interface Media {
  uploads: string[]
  upload: (file: File) => Promise<string>
}
export const MediaContext = createContext<Media | null>(null)
export const useMedia = () => useContext(MediaContext)!

/** Set while something on screen is not saved, so the panel can ask before leaving it. */
export const UnsavedContext = createContext<RefObject<boolean>>({ current: false })
export function useUnsaved(dirty: boolean) {
  const unsaved = useContext(UnsavedContext)
  useEffect(() => {
    if (!dirty) return
    unsaved.current = true
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => {
      unsaved.current = false
      window.removeEventListener('beforeunload', warn)
    }
  }, [dirty, unsaved])
}

const tones = {
  primary: 'bg-magenta text-white hover:bg-violet',
  plain: 'border border-ink/15 bg-white text-ink hover:border-magenta hover:text-magenta',
  danger: 'border border-ink/15 bg-white text-[#b3165f] hover:border-[#b3165f]',
}

export function Btn({ tone = 'plain', className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof tones }) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${tones[tone]} ${className}`}
    />
  )
}

export const inputCls = 'w-full rounded-xl border border-line bg-white px-4 py-3 text-[0.95rem] text-ink outline-none transition-shadow focus:border-magenta focus:shadow-[0_0_0_3px_rgb(215_42_145_/_0.14)]'

interface FieldProps {
  label: string
  hint?: string
  value: string
  onChange: (v: string) => void
  type?: string
  rows?: number
  required?: boolean
  placeholder?: string
  list?: string[]
  className?: string
}

export function Field({ label, hint, value, onChange, type = 'text', rows, required, placeholder, list, className = '' }: FieldProps) {
  const id = useId()
  const shared = { id, value, required, placeholder, 'aria-describedby': hint ? `${id}-hint` : undefined, className: inputCls }
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
        {!required && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {rows ? (
        <textarea {...shared} rows={rows} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...shared} type={type} list={list ? `${id}-list` : undefined} onChange={(e) => onChange(e.target.value)} />
      )}
      {list && (
        <datalist id={`${id}-list`}>
          {list.map((l) => (
            <option key={l} value={l} />
          ))}
        </datalist>
      )}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  )
}

export function Check({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-magenta" />
      <span>
        <span className="block font-semibold text-ink">{label}</span>
        {hint && <span className="block text-sm text-muted">{hint}</span>}
      </span>
    </label>
  )
}

/** On/off switch. */
export function Switch({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4">
      <span>
        <span className="block font-semibold text-ink">{label}</span>
        {hint && <span className="mt-0.5 block text-sm text-muted">{hint}</span>}
      </span>
      <span className="relative mt-0.5 h-7 w-12 shrink-0">
        <input
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none !rounded-full bg-[#8a8296] transition-colors checked:bg-magenta"
        />
        <span aria-hidden className="pointer-events-none absolute top-1 left-1 h-5 w-5 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  )
}

export function Panel({ title, hint, action, children }: { title: string; hint?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <div className="mb-4 flex min-h-9 items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.02em]">{title}</h2>
          {hint && <p className="mt-0.5 text-sm text-muted">{hint}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

/** Editor page: the form on the left, visibility and preview on the right. */
export function EditorLayout({ side, children }: { side: ReactNode; children: ReactNode }) {
  return (
    <div className="grid items-start gap-6 min-[75rem]:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="min-w-0 space-y-6">{children}</div>
      <div className="min-w-0 space-y-6 min-[75rem]:sticky min-[75rem]:top-6">{side}</div>
    </div>
  )
}

/** Small version of the card visitors will see. */
export function CardPreview({ image, category, title, summary }: { image?: string; category: string; title: string; summary: string }) {
  return (
    <Panel title="Preview">
      <div className="overflow-hidden rounded-xl border border-line">
        {image ? <Thumb src={image} className="aspect-[16/10] w-full object-top" /> : <div className="flex aspect-[16/10] items-center justify-center bg-lavender text-sm text-muted">No image yet</div>}
        <div className="p-4 break-words">
          <p className="text-xs font-semibold text-magenta">{category || 'Category'}</p>
          <p className="mt-1 font-semibold">{title || 'Title'}</p>
          <p className="mt-1 line-clamp-4 text-sm text-muted">{summary || 'Your short summary appears here.'}</p>
        </div>
      </div>
    </Panel>
  )
}

export function StatusPill({ live }: { live: boolean }) {
  return <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${live ? 'bg-[#e3f4ea] text-[#17613a]' : 'bg-lilac text-violet'}`}>{live ? 'On website' : 'Draft'}</span>
}

export function Chips<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={o === value}
          onClick={() => onChange(o)}
          className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${o === value ? 'border-violet bg-violet text-white' : 'border-line bg-white text-ink hover:border-magenta hover:text-magenta'}`}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

export interface Question {
  title: string
  text: string
  yes: string
  run: () => void
}

export function ConfirmDialog({ question, onClose }: { question: Question; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="confirm-title" className="m-auto w-[min(92vw,27rem)] rounded-3xl bg-white p-7 text-ink backdrop:bg-[#1f1030]/70">
      <h2 id="confirm-title" className="t-h3 break-words">
        {question.title}
      </h2>
      <p className="mt-2 text-muted">{question.text}</p>
      <div className="mt-7 flex flex-wrap justify-end gap-3">
        <Btn onClick={() => ref.current?.close()}>Cancel</Btn>
        <Btn
          tone="primary"
          onClick={() => {
            ref.current?.close()
            question.run()
          }}
        >
          {question.yes}
        </Btn>
      </div>
    </dialog>
  )
}

export function Thumb({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  if (failed) return <div className={`flex items-center justify-center bg-lavender p-2 text-center text-xs text-muted ${className}`}>Image not found</div>
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`bg-lavender object-cover ${className}`} />
}

/** Upload a new image, or pick one uploaded earlier. */
export function ImageDialog({ onPick, onClose }: { onPick: (path: string) => void; onClose: () => void }) {
  const media = useMedia()
  const ref = useRef<HTMLDialogElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])

  const add = async (file?: File) => {
    if (!file || busy) return
    setBusy(true)
    setError('')
    try {
      onPick(await media.upload(file))
    } catch (e) {
      setError((e as Error).message)
      setBusy(false)
    }
  }

  return (
    <dialog ref={ref} onClose={onClose} aria-label="Choose an image" className="m-auto max-h-[86svh] w-[min(94vw,56rem)] rounded-3xl bg-white p-6 text-ink backdrop:bg-[#1f1030]/70 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="t-h3">Choose an image</h2>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line hover:text-magenta">
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <label
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          void add(e.dataTransfer.files[0])
        }}
        className="mt-5 flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-ink/20 px-6 py-9 text-center transition-colors focus-within:border-magenta hover:border-magenta"
      >
        <Upload className="h-6 w-6 text-magenta" aria-hidden />
        <span className="mt-3 font-semibold">{busy ? 'Uploading…' : 'Upload from your computer'}</span>
        <span className="mt-1 text-sm text-muted">JPG, PNG or WebP. Click here or drop a file. Wide photos of 1600px or more look sharpest.</span>
        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={busy} onChange={(e) => void add(e.target.files?.[0])} className="sr-only" />
      </label>
      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-blush px-4 py-3 text-sm text-[#8c1450]">
          {error}
        </p>
      )}
      {media.uploads.length > 0 && (
        <>
          <h3 className="mt-7 mb-3 font-semibold">Uploaded before</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {media.uploads.map((u) => (
              <button key={u} type="button" onClick={() => onPick(u)} aria-label={`Use ${u.slice(9)}`} className="overflow-hidden rounded-xl border-2 border-line hover:border-magenta">
                <Thumb src={u} className="aspect-[16/10] w-full" />
              </button>
            ))}
          </div>
        </>
      )}
    </dialog>
  )
}

interface ImageFieldProps {
  label: string
  value: ImageRef | null
  onChange: (v: ImageRef | null) => void
  withAlt?: boolean
}

export function ImageField({ label, value, onChange, withAlt = true }: ImageFieldProps) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <p className="mb-1.5 text-sm font-semibold">{label}</p>
      <div className="grid gap-5 sm:grid-cols-[18rem_1fr]">
        {value ? (
          <Thumb src={value.src} alt={value.alt} className="aspect-[16/10] w-full rounded-2xl border border-line object-top" />
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink/20 text-sm font-semibold text-muted hover:border-magenta hover:text-magenta"
          >
            <ImagePlus className="h-6 w-6" aria-hidden />
            Add image
          </button>
        )}
        {value && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <Btn onClick={() => setOpen(true)}>Change image</Btn>
              <Btn tone="danger" onClick={() => onChange(null)}>
                Remove
              </Btn>
            </div>
            {withAlt && <Field label="What the image shows" hint="Read aloud to blind visitors and used by Google." value={value.alt} onChange={(alt) => onChange({ ...value, alt })} />}
          </div>
        )}
      </div>
      {open && (
        <ImageDialog
          onClose={() => setOpen(false)}
          onPick={(src) => {
            onChange({ src, alt: value?.alt ?? '' })
            setOpen(false)
          }}
        />
      )}
    </div>
  )
}

/** Sticky save bar for the editors. */
export function SaveBar({ busy, dirty, onCancel, label = 'Save' }: { busy: boolean; dirty: boolean; onCancel: () => void; label?: string }) {
  useUnsaved(dirty)
  return (
    <div className="sticky bottom-0 z-10 -mx-5 mt-6 flex items-center justify-end gap-3 border-t border-line bg-white px-5 py-3 sm:-mx-8 sm:px-8">
      {dirty && <p className="mr-auto text-sm text-muted max-sm:hidden">You have unsaved changes</p>}
      <Btn onClick={onCancel}>{dirty ? 'Cancel' : 'Back'}</Btn>
      <Btn tone="primary" type="submit" disabled={busy || !dirty}>
        {busy ? 'Saving…' : label}
      </Btn>
    </div>
  )
}
