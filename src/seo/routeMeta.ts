/**
 * Static route metadata. The React app (via <SEO>) and the build script
 * (scripts/postbuild.mjs) both import it, so every route ships the correct
 * <title>, description, canonical and Open Graph tags in its static HTML,
 * before any JavaScript runs.
 *
 * Keep this file free of imports so Node can load it directly.
 */
export interface RouteMeta {
  path: string
  title: string
  description: string
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly'
  priority?: number
  noindex?: boolean
}

export const routeMeta: Record<string, RouteMeta> = {
  home: {
    path: '/',
    title: 'AI Software Development Company in Coimbatore | Divasprik',
    description: 'Divasprik builds custom software, AI automation and digital products in Coimbatore for businesses across India and worldwide.',
    changefreq: 'weekly',
    priority: 1,
  },
  about: {
    path: '/about',
    title: 'About Divasprik | AI Enterprise Solutions & Innovation',
    description:
      'Discover Divasprik, an AI enterprise solutions company focused on intelligent automation, innovative software engineering, and business transformation.',
    changefreq: 'monthly',
    priority: 0.8,
  },
  products: {
    path: '/products',
    title: 'AI Products & Enterprise Solutions | Divasprik',
    description:
      "Explore Divasprik's intelligent products and enterprise technology solutions designed to improve workflows, automation, and business performance.",
    changefreq: 'weekly',
    priority: 0.9,
  },
  portfolio: {
    path: '/portfolio',
    title: 'Portfolio: Websites & Software Projects | Divasprik',
    description:
      'See websites and software platforms designed, built and launched by Divasprik, including Divkshetra temple management software and DIVDC digital business cards.',
    changefreq: 'weekly',
    priority: 0.9,
  },
  blogs: {
    path: '/blogs',
    title: 'AI & Technology Insights | Divasprik Blog',
    description:
      'Explore insights from Divasprik on artificial intelligence, enterprise software, workflow automation, emerging technologies, and digital transformation.',
    changefreq: 'weekly',
    priority: 0.7,
  },
  contact: {
    path: '/contact',
    title: "Contact Divasprik | Let's Build Intelligent Solutions",
    description:
      'Contact Divasprik to discuss AI enterprise solutions, software development, intelligent automation, and digital transformation opportunities.',
    changefreq: 'yearly',
    priority: 0.8,
  },
  admin: { path: '/admin', title: 'Admin | Divasprik', description: 'Divasprik website administration.', noindex: true },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy | Divasprik',
    description: 'How Divasprik collects, uses and protects the information you share through divasprik.com.',
    changefreq: 'yearly',
    priority: 0.2,
  },
  terms: {
    path: '/terms',
    title: 'Terms & Conditions | Divasprik',
    description: 'The terms and conditions that govern your use of the divasprik.com website.',
    changefreq: 'yearly',
    priority: 0.2,
  },
}

/** Old URLs from the previous site, permanently redirected to their new homes. */
export const legacyRedirects: { from: string; to: string }[] = [
  { from: '/services', to: '/products#solutions' },
  { from: '/why-us', to: '/about' },
  { from: '/blog', to: '/blogs' },
  { from: '/privacy', to: '/privacy-policy' },
]
