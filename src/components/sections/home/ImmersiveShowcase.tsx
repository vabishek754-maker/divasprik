import { useLayoutEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap } from '../../../lib/animations'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { siteImage } from '../../../data/siteImages'
import { Button } from '../../common/Button'

const showcase = siteImage('home-showcase').src

/**
 * Cinematic scroll moment: the section pins, a framed image expands from a
 * rounded card to full screen while the giant word "Intelligence" splits
 * apart, then a caption rises over the image.
 * The caption is not a heading, so the page keeps the SEO brief's outline.
 */
export function ImmersiveShowcase() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !root.current) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      })
      tl.fromTo('[data-sc="frame"]', { clipPath: 'inset(22% 26% 22% 26% round 2.75rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 0rem)', duration: 1 }, 0)
        .fromTo('[data-sc="img"]', { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
        .fromTo('[data-sc="left"]', { xPercent: 0 }, { xPercent: -70, opacity: 0, duration: 0.8 }, 0)
        .fromTo('[data-sc="right"]', { xPercent: 0 }, { xPercent: 70, opacity: 0, duration: 0.8 }, 0)
        .fromTo('[data-sc="shade"]', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.6)
        .fromTo('[data-sc="caption"] > *', { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.35 }, 0.72)
    }, root)
    return () => ctx.revert()
  }, [reduced])

  const caption = (
    <div data-sc="caption" className="container-x relative z-10 pb-[10svh] text-white">
      <p className="text-[0.72rem] font-bold tracking-[0.25em] text-white/75 uppercase">Divasprik · Intelligence Beyond</p>
      <p className="t-h1 mt-5 max-w-[16ch] text-white">
        Turning possibilities into <span className="serif-accent">intelligent realities.</span>
      </p>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
        AI software, intelligent automation and cloud platforms, engineered end to end for businesses that want to lead.
      </p>
      <div className="mt-9">
        <Button to="/contact" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
          Start a project
        </Button>
      </div>
    </div>
  )

  if (reduced) {
    return (
      <section aria-label="Divasprik vision" className="relative flex min-h-[85svh] items-end overflow-hidden">
        <img src={showcase} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div aria-hidden className="absolute inset-0 bg-[#1f1030]/70" />
        {caption}
      </section>
    )
  }

  return (
    <section ref={root} aria-label="Divasprik vision" className="relative h-[280vh] bg-milk">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* Giant word that parts as the image opens */}
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-between px-[3vw] font-display font-semibold tracking-[-0.06em] text-ink">
          <span data-sc="left" className="text-[clamp(3rem,13vw,13rem)] leading-none">Intelli</span>
          <span data-sc="right" className="serif-accent text-[clamp(3rem,13vw,13rem)] leading-none text-magenta">gence</span>
        </div>
        <div data-sc="frame" className="absolute inset-0 flex items-end overflow-hidden" style={{ clipPath: 'inset(22% 26% 22% 26% round 2.75rem)' }}>
          <img data-sc="img" src={showcase} alt="" className="absolute inset-0 h-full w-full object-cover will-change-transform" loading="lazy" decoding="async" />
          <div data-sc="shade" aria-hidden className="absolute inset-0 bg-[#1f1030]/70 opacity-0" />
          {caption}
        </div>
      </div>
    </section>
  )
}
