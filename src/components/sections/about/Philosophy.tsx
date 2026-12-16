import { useLayoutEffect, useRef } from 'react'
import { Cpu, Lightbulb, RefreshCw, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react'
import { gsap } from '../../../lib/animations'
import { SectionHeading, g, t } from '../../common/SectionHeading'

const items: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Lightbulb, title: 'Innovation', body: 'We explore emerging technology with intent, adopting what creates real advantage for our clients and leaving novelty for its own sake behind.' },
  { icon: Cpu, title: 'Intelligence', body: 'Applied AI: prediction, automation, NLP and intelligent search, embedded where it measurably improves how a business runs.' },
  { icon: Wrench, title: 'Engineering', body: 'Disciplined software engineering, with clear architecture, tested code and integrations that hold up over the long term.' },
  { icon: ShieldCheck, title: 'Reliability', body: 'Security from day one, responsive delivery and one accountable team from discovery to ongoing support.' },
  { icon: RefreshCw, title: 'Transformation', body: 'Modernising legacy systems, automating workflows and moving to the cloud, so organisations can scale with confidence.' },
]

/**
 * Horizontal scroll storytelling. On large screens the section pins and the
 * panels travel sideways with vertical scroll. Smaller screens and reduced
 * motion get a natural vertical stack.
 */
export function Philosophy() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current
      const sec = section.current
      if (!el || !sec) return
      const distance = () => el.scrollWidth - window.innerWidth + 80
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sec,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
      // Each panel's orb drifts as it crosses the viewport
      gsap.utils.toArray<HTMLElement>('[data-orb]').forEach((orb) => {
        gsap.fromTo(orb, { x: 80, scale: 0.8 }, {
          x: -80,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: { trigger: orb.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={section} aria-labelledby="philosophy-title" className="relative overflow-hidden py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div className="container-x">
        <SectionHeading id="philosophy-title" eyebrow="Our philosophy" title={[t('Five principles.'), g('One way of building.')]} />
      </div>
      <div className="container-x mt-12 lg:mt-14 lg:max-w-none lg:px-0">
        <div ref={track} className="flex flex-col gap-5 lg:w-max lg:flex-row lg:gap-6 lg:pl-[max(3rem,calc((100vw-1320px)/2+3rem))]">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <article
                key={it.title}
                className="glass relative flex min-h-[18rem] flex-col justify-between overflow-hidden rounded-[var(--radius-4xl)] p-8 sm:p-10 lg:h-[26rem] lg:w-[min(30rem,38vw)]"
              >
                <div className="relative flex items-start justify-between">
                  <span className="bg-brand inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-[var(--shadow-glow)]">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="text-gradient text-[4.5rem] leading-none font-bold tracking-[-0.06em] opacity-30">0{i + 1}</span>
                </div>
                <div className="relative mt-10">
                  <h3 className="text-[clamp(1.8rem,1.4rem+1.2vw,2.6rem)] font-bold tracking-[-0.04em]">{it.title}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-muted">{it.body}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
