import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { services } from '../../../data/services'
import { serviceImage } from '../../../data/siteImages'
import { SectionHeading, g, t } from '../../common/SectionHeading'
import { ServiceIcon } from '../../common/ServiceIcon'
import { ScrollReveal } from '../../animations/ScrollReveal'
import { ParallaxImage } from '../../animations/ParallaxImage'

/** Detailed solution lines. The anchors match the old /services#… URLs. */
export function SolutionsDetail() {
  return (
    <section id="solutions" aria-labelledby="solutions-detail-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="solutions-detail-title"
          eyebrow="Enterprise solutions"
          title={[t('Solutions engineered around'), g('your workflows.')]}
          description="Every engagement is tailored. These are the solution lines our team designs, builds and supports for businesses in India and worldwide."
        />
        <div className="mt-16 space-y-6">
          {services.map((s, i) => {
            const pic = serviceImage(s.id)
            return (
            <ScrollReveal key={s.id} variant="up">
              <article id={s.id} className="glass grid scroll-mt-28 gap-8 overflow-hidden rounded-[var(--radius-5xl)] p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
                <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-4">
                    <ServiceIcon name={s.icon} />
                    <span className="t-eyebrow">{s.short}</span>
                  </div>
                  <h3 className="t-h2 mt-6 !text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)]">{s.title}</h3>
                  <p className="t-lead mt-4">{s.summary}</p>
                  <Link
                    to={`/contact?service=${encodeURIComponent(s.title.replace('&', 'and'))}`}
                    className="group mt-8 inline-flex items-center gap-2 font-semibold text-violet"
                  >
                    Discuss this solution
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
                  </Link>
                </div>
                <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-1' : ''}`}>
                  {pic && (
                    <ParallaxImage src={pic.md} alt={pic.alt} depth={6} reveal={false} className="mb-5 aspect-[16/9] w-full rounded-[2rem]" />
                  )}
                  <div className="bg-soft relative rounded-[2rem] p-7 sm:p-9">
                    <p className="t-eyebrow mb-4">What&rsquo;s included</p>
                    <ul className="space-y-3">
                      {s.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-3 text-ink/85">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-magenta" aria-hidden />
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
