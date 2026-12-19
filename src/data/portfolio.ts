import { content } from '../content/live'

/** Projects are edited in the admin panel (/admin) and saved in MySQL. */
export const portfolio = content.projects

export const portfolioCategories = Array.from(new Set(portfolio.map((p) => p.category)))

export const getProject = (slug: string) => portfolio.find((p) => p.slug === slug)

/** "https://www.example.com/" → "example.com" */
export const siteName = (url: string) => url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')
