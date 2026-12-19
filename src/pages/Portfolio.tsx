import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { SEO } from '../seo/SEO'
import { routeMeta } from '../seo/routeMeta'
import { breadcrumbLd, serviceListLd } from '../seo/structuredData'
import { portfolio, portfolioCategories } from '../data/portfolio'
import { services } from '../data/services'
import { serviceImage } from '../data/siteImages'
import { scrollToTarget } from '../lib/animations'
import { PageHero } from '../components/sections/shared/PageHero'
import { FinalCTA } from '../components/sections/shared/FinalCTA'
import { ProjectCard } from '../components/sections/portfolio/ProjectCard'
import { ScrollReveal } from '../components/animations/ScrollReveal'
import { SectionHeading } from '../components/common/SectionHeading'
import { Button } from '../components/common/Button'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Portfolio', path: '/portfolio' },
]

export default function Portfolio() {
  const m = routeMeta.portfolio
  const [category, setCategory] = useState('All')
  const shown = category === 'All' ? portfolio : portfolio.filter((p) => p.category === category)

  return (
    <>
      <SEO title={m.title} description={m.description} path={m.path} jsonLd={[breadcrumbLd(crumbs), serviceListLd(services)]} />
      <PageHero
        layout="center"
        crumbs={crumbs}
        eyebrow="Portfolio"
        title={[{ text: 'Websites and Software' }, { text: 'We Have Built.', className: 'serif-accent text-gradient' }]}
        description="See the platforms our team has designed, built and launched, and the services behind them."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => scrollToTarget('#projects')} icon={<ArrowDown className="h-4 w-4" />}>
            See our work
          </Button>
          <Button variant="secondary" onClick={() => scrollToTarget('#portfolio-services')}>
            Our services
          </Button>
        </div>
      </PageHero>

      <section id="projects" aria-labelledby="projects-title" className="scroll-mt-28 pt-8 pb-24 sm:pb-32">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id="projects-title" eyebrow="Our work" title="Live projects" />
            {portfolio.length > 3 && portfolioCategories.length > 1 && (
              <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
                {['All', ...portfolioCategories].map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={c === category}
                    onClick={() => setCategory(c)}
                    className={`h-11 rounded-full px-5 text-sm font-semibold transition-colors ${c === category ? 'bg-magenta text-white' : 'border border-line bg-white text-ink/75 hover:border-magenta hover:text-magenta'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>
          {shown.length ? (
            <ScrollReveal key={category} stagger={0.1} className="mt-12 grid gap-6 md:grid-cols-2">
              {shown.map((p) => (
                <div key={p.slug} data-reveal-item>
                  <ProjectCard project={p} />
                </div>
              ))}
            </ScrollReveal>
          ) : (
            <p className="t-lead mt-12">New projects are being added. Contact us to see examples of our recent work.</p>
          )}
        </div>
      </section>

      <section id="portfolio-services" aria-labelledby="portfolio-services-title" className="scroll-mt-20 bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            id="portfolio-services-title"
            eyebrow="Our services"
            title="What we can build for you"
            description="Every project starts with one of these four service lines."
          />
          <ScrollReveal stagger={0.1} className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2">
            {services.map((s) => {
              const pic = serviceImage(s.id)
              return (
                <article key={s.id} data-reveal-item className="group relative">
                  {pic && (
                    <div className="aspect-[16/9] overflow-hidden rounded-[1.75rem]">
                      <img src={pic.md} alt={pic.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-liquid)] group-hover:scale-105" />
                    </div>
                  )}
                  <h3 className="t-h3 mt-6 flex items-start justify-between gap-4">
                    <Link to={`/products#${s.id}`} className="after:absolute after:inset-0">
                      {s.title}
                    </Link>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-magenta transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                  </h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted">{s.summary}</p>
                </article>
              )
            })}
          </ScrollReveal>
          <div className="mt-14">
            <Button to="/contact" icon={<ArrowRight className="h-4 w-4" />}>
              Discuss your project
            </Button>
          </div>
        </div>
      </section>

      <FinalCTA title="Your project could be next." description="Tell us what you want to build. We will help you plan it, design it and launch it." cta="Start a project" />
    </>
  )
}
