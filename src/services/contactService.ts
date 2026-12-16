import { CONTACT_ENDPOINT } from '../lib/constants'
import type { ContactFormValues } from '../lib/validation'

export class ContactNotConfiguredError extends Error {
  constructor() {
    super('The contact form endpoint has not been configured.')
    this.name = 'ContactNotConfiguredError'
  }
}

export class SpamSuspectedError extends Error {
  constructor() {
    super('Submission rejected.')
    this.name = 'SpamSuspectedError'
  }
}

/** Submissions faster than this are treated as automated. */
const MIN_FILL_MS = 3000

/**
 * Sends an enquiry to the configured endpoint (VITE_CONTACT_ENDPOINT).
 * The included serverless function (`api/contact.ts`) is the default target,
 * but any JSON endpoint (Formspree, Web3Forms, a custom API) works.
 *
 * The promise resolves only when the server returns a 2xx response, so the UI
 * never shows a success message for a submission that did not go through.
 */
export async function submitContact(values: ContactFormValues, startedAt: number): Promise<void> {
  if (values.website) throw new SpamSuspectedError()
  if (Date.now() - startedAt < MIN_FILL_MS) throw new SpamSuspectedError()
  if (!CONTACT_ENDPOINT) throw new ContactNotConfiguredError()

  const { website: _hp, ...payload } = values
  void _hp

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...payload, source: window.location.href, submittedAt: new Date().toISOString() }),
      signal: controller.signal,
    })
    if (!res.ok) {
      let message = `Request failed (${res.status})`
      try {
        const data = (await res.json()) as { error?: string; message?: string }
        message = data.error || data.message || message
      } catch {
        /* non-JSON error body */
      }
      throw new Error(message)
    }
  } finally {
    window.clearTimeout(timeout)
  }
}
