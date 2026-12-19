import { useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { SEO } from '../seo/SEO'
import { breadcrumbLd } from '../seo/structuredData'
import { getProject, portfolio } from '../data/portfolio'
import { PageHero } from '../components/sections/shared/PageHero'
import { FinalCTA } from '../components/sections/shared/FinalCTA'
import { BrowserFrame } from '../components/sections/portfolio/BrowserFrame'
import { ProjectCard } from '../components/sections/portfolio/ProjectCard'
import { ScrollReveal } from '../components/animations/ScrollReveal'
import { Button } from '../components/common/Button'
import NotFound from './NotFound'

export default function PortfolioDetails() {
  const { slug = '' } = useParams()
  const p = getProject(slug)
  if (!p) return <NotFound />

  const path = `/portfolio/${p.slug}`
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: p.title, path },
  ]
  const facts: [string, string][] = [
    ['Client', p.client],
    ['Year', p.year],
    ['Type', p.category],
    ['Services', p.services.join(', ')],
    ['Technology', p.technologies.join(', ')],
  ]
  const paragraphs = p.overview.split(/\n\s*\n/).filter((t) => t.trim())
  const others = portfolio.filter((o) => o.slug !== p.slug).slice(0, 2)

  return (
    <>
      <SEO title={`${p.title} | Divasprik Portfolio`} description={p.summary} path={path} image={p.cover?.src} jsonLd={[breadcrumbLd(crumbs)]} />
      <PageHero crumbs={crumbs} eyebrow={p.category} title={p.title} description={p.summary}>
        <div className="flex flex-wrap gap-3">
          {p.url && (
            <Button href={p.url} icon={<ArrowUpRight className="h-4 w-4" />}>
              Visit website
            </Button>
          )}
          <Button to="/portfolio" variant="secondary" icon={<ArrowLeft className="h-4 w-4" />}>
            All projects
          </Button>
        </div>
      </PageHero>

      {p.cover && (
        <div className="container-x">
          <ScrollReveal variant="scale">
            <BrowserFrame src={p.cover.src} alt={p.cover.alt} url={p.url} eager className="shadow-[var(--shadow-lift)]" />
          </ScrollReveal>
        </div>
      )}

      <section aria-labelledby="project-about" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 id="project-about" className="t-h2">
              About the project
            </h2>
            {(paragraphs.length ? paragraphs : [p.summary]).map((t, i) => (
              <p key={i} className="t-lead mt-6 max-w-2xl whitespace-pre-line">
                {t}
              </p>
            ))}
            {p.highlights.length > 0 && (
              <>
                <h3 className="t-h3 mt-12">Highlights</h3>
                <ul className="mt-6 space-y-4">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-[1.05rem] text-ink/85">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-magenta" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <dl className="h-fit divide-y divide-line border-y border-line lg:col-span-5">
            {facts
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 py-5">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-semibold text-ink">{v}</dd>
                </div>
              ))}
          </dl>
        </div>
      </section>

      {p.gallery.length > 0 && (
        <section aria-label={`${p.title} screenshots`} className="pb-20 sm:pb-28">
          <ScrollReveal stagger={0.1} className={`container-x grid gap-6 ${p.gallery.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {p.gallery.map((g) => (
              <img key={g.src} data-reveal-item src={g.src} alt={g.alt} loading="lazy" decoding="async" className="h-auto w-full rounded-[1.75rem] border border-line" />
            ))}
          </ScrollReveal>
        </section>
      )}

      {others.length > 0 && (
        <section aria-labelledby="more-projects" className="bg-white py-20 sm:py-28">
          <div className="container-x">
            <h2 id="more-projects" className="t-h2">
              More projects
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {others.map((o) => (
                <ProjectCard key={o.slug} project={o} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCTA title="Want something like this?" description="Tell us about your idea and we will show you how we would build it." cta="Start a project" />
    </>
  )
}
