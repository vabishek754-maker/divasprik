import { useLayoutEffect, useRef } from 'react'
import { approachSteps } from '../../../data/services'
import { gsap } from '../../../lib/animations'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { SectionHeading, g, t } from '../../common/SectionHeading'

/** Animated timeline. The gradient line fills with scroll and each step lights up as it is reached. */
export function Approach() {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-line-fill]', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 65%', end: 'bottom 65%', scrub: 0.5 },
      })
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
        gsap.from(step.querySelector('[data-step-body]'), {
          y: 32,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: step, start: 'top 80%', once: true },
        })
        gsap.to(step.querySelector('[data-step-dot]'), {
          backgroundColor: '#D72A91',
          scale: 1.15,
          boxShadow: '0 0 0 8px rgb(215 42 145 / 0.12)',
          duration: 0.4,
          scrollTrigger: { trigger: step, start: 'top 65%', toggleActions: 'play none none reverse' },
        })
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section aria-labelledby="approach-title" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="approach-title"
              eyebrow="Our approach"
              title={[t('From first conversation to'), g('continuous evolution.')]}
              description="One accountable team across the full product lifecycle, with end-to-end delivery built on international standards."
            />
          </div>
        </div>

        <div ref={ref} className="relative lg:col-span-7">
          <div aria-hidden className="absolute top-2 bottom-2 left-[1.15rem] w-[2px] rounded-full bg-line">
            <div data-line-fill className="bg-brand h-full w-full origin-top rounded-full" />
          </div>
          <ol className="space-y-12 sm:space-y-14">
            {approachSteps.map((s, i) => (
              <li key={s.title} data-step className="relative grid grid-cols-[2.5rem_1fr] gap-6 sm:gap-8">
                <span
                  data-step-dot
                  aria-hidden
                  className="relative z-10 mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full border-4 border-milk bg-purple/40 text-xs font-bold text-white"
                >
                  {i + 1}
                </span>
                <div data-step-body>
                  <p className="text-xs font-bold tracking-[0.2em] text-muted uppercase">Step 0{i + 1}</p>
                  <h3 className="mt-2 text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] font-bold tracking-[-0.035em]">{s.title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
