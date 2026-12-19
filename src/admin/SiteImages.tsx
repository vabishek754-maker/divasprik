import { useState } from 'react'
import type { CollectionData, ImageRef } from '../content/schema'
import { defaultImage, imageSlots, type ImageSlot } from '../data/siteImages'
import { Btn, Chips, Field, ImageDialog, Thumb, useUnsaved } from './ui'

type Overrides = CollectionData['images']['overrides']

/** Every photo on the site, one page at a time, each with a Change button. */
export function SiteImages({ overrides, busy, onSave }: { overrides: Overrides; busy: boolean; onSave: (o: Overrides) => Promise<boolean> }) {
  const [picking, setPicking] = useState<ImageSlot | null>(null)
  /** Chosen but not saved yet */
  const [drafts, setDrafts] = useState<Partial<Record<ImageSlot, ImageRef>>>({})
  const setDraft = (slot: ImageSlot, image?: ImageRef) => setDrafts((o) => ({ ...o, [slot]: image }))
  const [page, setPage] = useState<string>('Home')
  useUnsaved(Object.values(drafts).some(Boolean))
  const slots = Object.keys(imageSlots) as ImageSlot[]
  const pages = Array.from(new Set<string>(slots.map((s) => imageSlots[s].page)))

  return (
    <div>
      <div className="mb-6">
        <Chips label="Choose a page" options={pages} value={page} onChange={setPage} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 min-[75rem]:grid-cols-3">
        {slots
          .filter((s) => imageSlots[s].page === page)
          .map((slot) => {
            const own = overrides[slot]
            const editing = drafts[slot]
            const shown = editing ?? own ?? { src: defaultImage(slot).md, alt: defaultImage(slot).alt }
            return (
              <div key={slot} className={`flex flex-col overflow-hidden rounded-2xl border bg-white ${editing ? 'border-magenta' : 'border-line'}`}>
                <Thumb src={shown.src} alt={shown.alt} className="aspect-[16/10] w-full" />
                <div className="flex flex-1 flex-col justify-between border-t border-line p-5">
                  <p className="font-semibold">{imageSlots[slot].label}</p>
                  {editing ? (
                    <div className="mt-3 space-y-3">
                      <Field label="What the image shows" value={editing.alt} onChange={(alt) => setDraft(slot, { ...editing, alt })} />
                      <div className="flex flex-wrap gap-2">
                        <Btn tone="primary" disabled={busy} onClick={async () => (await onSave({ ...overrides, [slot]: editing })) && setDraft(slot)}>
                          {busy ? 'Saving…' : 'Save'}
                        </Btn>
                        <Btn onClick={() => setDraft(slot)}>Cancel</Btn>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Btn aria-label={`Change image: ${imageSlots[slot].label}`} onClick={() => setPicking(slot)}>
                        Change photo
                      </Btn>
                      {own && (
                        <Btn
                          disabled={busy}
                          onClick={() => {
                            const { [slot]: _gone, ...rest } = overrides
                            void onSave(rest)
                          }}
                        >
                          Use original
                        </Btn>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
      </div>
      {picking && (
        <ImageDialog
          onClose={() => setPicking(null)}
          onPick={(src) => {
            setDraft(picking, { src, alt: '' })
            setPicking(null)
          }}
        />
      )}
    </div>
  )
}
