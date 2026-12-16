/**
 * Serverless contact endpoint (Vercel Node/Edge-compatible "fetch" handler).
 *
 * It validates the enquiry, runs basic spam checks, and emails it to the team through
 * Resend's HTTP API (no SDK dependency). Set these environment variables on the host:
 *   RESEND_API_KEY      – API key from https://resend.com
 *   CONTACT_TO_EMAIL    – inbox that receives enquiries (e.g. hello@divasprik.com)
 *   CONTACT_FROM_EMAIL  – verified sender, e.g. "Divasprik Website <web@divasprik.com>"
 *   ALLOWED_ORIGIN      – optional, e.g. https://divasprik.com
 *
 * Then set VITE_CONTACT_ENDPOINT=/api/contact for the frontend build.
 * It returns 2xx only after the email provider has accepted the message.
 */
export const config = { runtime: 'edge' }

type Payload = Record<string, unknown>

const SERVICES = [
  'AI-Based Software Development',
  'AI Workflow Automation',
  'Custom Application Development',
  'Enterprise and Cloud Solutions',
  'Ecommerce Development',
  'Software Discovery and Planning',
  'Others',
]

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

function json(status: number, body: unknown, origin: string) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}

export default async function handler(req: Request): Promise<Response> {
  const env = (globalThis as unknown as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {}
  const origin = env.ALLOWED_ORIGIN || '*'
  if (req.method === 'OPTIONS') return json(204, null, origin)
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' }, origin)

  let data: Payload
  try {
    data = (await req.json()) as Payload
  } catch {
    return json(400, { error: 'Invalid JSON' }, origin)
  }

  const fullName = str(data.fullName, 100)
  const email = str(data.email, 200)
  const company = str(data.company, 120)
  const phone = str(data.phone, 20)
  const country = str(data.country, 60)
  const service = str(data.service, 60)
  const budget = str(data.budget, 60)
  const details = str(data.details, 4000)

  // Server-side validation mirrors the client Zod schema
  const errors: string[] = []
  if (fullName.length < 2) errors.push('fullName')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('email')
  if (company.length < 2) errors.push('company')
  if (country.length < 2) errors.push('country')
  if (!SERVICES.includes(service)) errors.push('service')
  if (details.length < 20) errors.push('details')
  if (phone && !/^\+?[0-9\s\-()]{7,20}$/.test(phone)) errors.push('phone')
  if (errors.length) return json(422, { error: `Please check: ${errors.join(', ')}` }, origin)

  // Spam heuristics: honeypot field and excessive links
  if (str(data.website, 200)) return json(400, { error: 'Submission rejected' }, origin)
  if ((details.match(/https?:\/\//g) || []).length > 3) return json(400, { error: 'Too many links in message' }, origin)

  const key = env.RESEND_API_KEY
  const to = env.CONTACT_TO_EMAIL
  const from = env.CONTACT_FROM_EMAIL
  if (!key || !to || !from) return json(503, { error: 'Contact service is not configured' }, origin)

  const rows: [string, string][] = [
    ['Name', fullName],
    ['Email', email],
    ['Company', company],
    ['Phone', phone || '—'],
    ['Country', country],
    ['Service', service],
    ['Budget', budget || 'Not specified'],
  ]
  const html = `<h2>New website enquiry</h2><table>${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#777"><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table><h3>Project details</h3><p style="white-space:pre-wrap">${escapeHtml(details)}</p>`

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Website enquiry: ${service} (${company})`, html }),
  })
  if (!res.ok) return json(502, { error: 'Email delivery failed. Please email us directly.' }, origin)
  return json(200, { ok: true }, origin)
}
