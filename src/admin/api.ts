import type { CollectionData, CollectionName } from '../content/schema'

export type Loaded = { [K in CollectionName]: { data: CollectionData[K]; version: string } }

export interface LoadResult {
  uploads: string[]
  collections: Loaded
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
  }
}

export async function api<T>(action: string, payload: Record<string, unknown> = {}): Promise<T> {
  let res: Response
  try {
    res = await fetch('/api/admin', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, ...payload }),
    })
  } catch {
    throw new ApiError('Could not reach the server. Check your connection and try again.', 0)
  }
  const data = (await res.json().catch(() => null)) as (T & { error?: string }) | null
  if (!data) throw new ApiError('The admin service is not running on this server.', res.status)
  if (!res.ok) throw new ApiError(data.error ?? 'Something went wrong.', res.status)
  return data
}

const MAX_WIDTH = 2560
const MAX_BYTES = 2.8 * 1024 * 1024

const toBlob = (c: HTMLCanvasElement, type: string, q: number) => new Promise<Blob | null>((r) => c.toBlob(r, type, q))

/** Shrinks a photo for the web (up to 2560px wide, WebP) before it is uploaded. */
export async function prepareImage(file: File): Promise<string> {
  let bmp: ImageBitmap
  try {
    bmp = await createImageBitmap(file)
  } catch {
    throw new ApiError('That file is not an image this browser can open. Use a JPG, PNG or WebP.', 422)
  }
  const scale = Math.min(1, MAX_WIDTH / bmp.width)
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bmp.width * scale)
  canvas.height = Math.round(bmp.height * scale)
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height)
  bmp.close()
  for (const q of [0.9, 0.8, 0.65]) {
    let blob = await toBlob(canvas, 'image/webp', q)
    if (blob?.type !== 'image/webp') blob = await toBlob(canvas, 'image/jpeg', q) // browsers that cannot write WebP
    if (blob && blob.size <= MAX_BYTES) {
      const url = await new Promise<string>((resolve, reject) => {
        const r = new FileReader()
        r.onload = () => resolve(r.result as string)
        r.onerror = () => reject(new ApiError('Could not read that image.', 422))
        r.readAsDataURL(blob)
      })
      return url.slice(url.indexOf(',') + 1)
    }
  }
  throw new ApiError('That image is too large. Use a smaller one.', 413)
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 80)
    .replace(/^-+|-+$/g, '')
