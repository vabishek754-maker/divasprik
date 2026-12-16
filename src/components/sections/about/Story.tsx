import { useLayoutEffect, useRef } from 'react'
import teamImg from '../../../assets/images/divasprik-team-meeting.jpg'
import { SectionHeading, g, t } from '../../common/SectionHeading'
import { ScrollReveal } from '../../animations/ScrollReveal'
import { gsap } from '../../../lib/animations'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

const pillars = [
  {
    k: 'Vision',
    v: 'Quality and best service. That has been our vision from day one, and it shapes every engagement.',
  },
  {
    k: 'Philosophy',
    v: 'Practical AI expertise combined with dependable software engineering. Each technology is applied to a defined business problem, not chosen for novelty.',
  },
  {
    k: 'Mission',
    v: 'To help companies ship faster, automate smarter and scale with confidence.',
  },
  {
    k: 'AI approach',
    v: 'Applied AI from feasibility and data-readiness reviews through to production models that are evaluated and improved continuously.',
  },
  {
    k: 'Enterprise strategy',
    v: 'One team across the full product lifecycle: end-to-end accountability, international standards, secure architecture and scalable engineering.',
  },
]

export function Story() {
  const imgWrap = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = imgWrap.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { clipPath: 'inset(18% 18% 18% 18% round 3rem)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 2.5rem)',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 30%', scrub: 0.6 },
      })
      gsap.fromTo(el.querySelector('img'), { scale: 1.25 }, {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section aria-labelledby="story-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                id="story-title"
                eyebrow="Our story"
                title={[t('Coimbatore engineering with a'), g('global outlook.')]}
                description="We build custom software, AI automation and digital products for startups, SMEs and enterprises across India and around the world."
              />
              <ScrollReveal delay={0.2}>
                <p className="mt-6 max-w-md leading-relaxed text-muted">
                  With more than five years of experience delivering modern business and IT consulting solutions worldwide, Divasprik brings engineering discipline and applied AI together, so businesses can turn ambitious ideas into dependable, intelligent systems.
                </p>
              </ScrollReveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div ref={imgWrap} className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] shadow-[var(--shadow-lift)]">
              <img
                src={teamImg}
                alt="A team in a meeting room reviewing a performance dashboard together"
                loading="lazy"
                width={1408}
                height={1008}
                className="h-full w-full object-cover"
              />
            </div>

            <ScrollReveal stagger={0.1} className="mt-12 divide-y divide-line">
              {pillars.map((p) => (
                <div key={p.k} data-reveal-item className="grid gap-2 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
                  <p className="t-eyebrow pt-1">{p.k}</p>
                  <p className="text-[1.08rem] leading-relaxed text-ink/85">{p.v}</p>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
