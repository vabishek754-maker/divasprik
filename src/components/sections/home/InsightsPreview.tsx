import { ArrowRight, PenLine } from 'lucide-react'
import { getPosts } from '../../../services/blogService'
import { SectionHeading, g, t } from '../../common/SectionHeading'
import { BlogCard } from '../../cards/BlogCard'
import { Button } from '../../common/Button'
import { ScrollReveal } from '../../animations/ScrollReveal'

export function InsightsPreview() {
  const latest = getPosts().slice(0, 3)
  return (
    <section aria-labelledby="insights-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="insights-title" eyebrow="Insights" title={[t('Ideas That Shape the'), g('Future.')]} />
          <ScrollReveal variant="fade">
            <Button to="/blogs" variant="secondary" icon={<ArrowRight className="h-4 w-4" />}>
              View All Insights
            </Button>
          </ScrollReveal>
        </div>

        {latest.length ? (
          <ScrollReveal stagger={0.12} className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((p) => (
              <div key={p.slug} data-reveal-item>
                <BlogCard post={p} />
              </div>
            ))}
          </ScrollReveal>
        ) : (
          <ScrollReveal variant="scale" className="mt-12">
            <div className="glass flex flex-col items-start gap-5 rounded-[var(--radius-4xl)] p-8 sm:flex-row sm:items-center sm:p-10">
              <span className="bg-brand inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-[var(--shadow-glow)]">
                <PenLine className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.02em]">Our first articles are on the way.</h3>
                <p className="mt-1.5 text-muted">
                  Perspectives on applied AI, intelligent automation, enterprise software and digital transformation are coming soon.
                </p>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}
