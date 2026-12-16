/**
 * Verified company facts, taken from the existing divasprik.com site
 * (home, /about, /services, /why-us, /contact).
 * Before you add anything here, confirm it with the company. Nothing in this file is invented.
 */
export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://divasprik.com'

export const COMPANY = {
  name: 'Divasprik',
  tagline: 'Intelligence Beyond',
  footerVision: 'Quality & Best Service is our Vision.',
  experience: '5+ years of experience delivering modern business and IT consulting solutions worldwide.',
  email: 'hello@divasprik.com',
  phoneDisplay: '+91 95260 82655',
  phoneHref: 'tel:+919526082655',
  location: {
    city: 'Coimbatore',
    region: 'Tamil Nadu',
    country: 'India',
    countryCode: 'IN',
    display: 'Coimbatore, India · Serving globally',
    // City-level coordinates only. No street address has been published.
    lat: 11.0168,
    lng: 76.9558,
  },
  responseTime: 'We typically respond within one business day.',
  /** Confirm the WhatsApp Business number before you set this. Leave it null to hide every WhatsApp CTA. */
  whatsapp: null as string | null,
  /** Add verified social profile URLs here. They are used in the footer and in the Organization JSON-LD sameAs list. */
  social: [] as { label: string; href: string }[],
  /** Working hours have not been published. Leave this null until they are confirmed. */
  hours: null as string | null,
  industries: ['E-commerce', 'Healthcare', 'Finance', 'Logistics', 'Education', 'Professional Services'],
} as const

/**
 * Sample/draft content (example blog posts and products) appears only when this flag is set.
 * Leave it off in production unless the company has approved the content.
 */
export const SHOW_SAMPLE_CONTENT = import.meta.env.VITE_SHOW_SAMPLE_CONTENT === 'true'

export const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || ''
