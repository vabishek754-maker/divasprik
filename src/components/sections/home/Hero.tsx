import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '../../common/Button'
import { gsap } from '../../../lib/animations'
import { hero } from '../../../data/home'
import { HERO_DELAY } from '../../../lib/intro'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import imgAi from '../../../assets/images/generative-ai-small-business-hd.webp'
import imgAiMd from '../../../assets/images/generative-ai-small-business-md.webp'
import imgAutomation from '../../../assets/images/ai-workflow-automation-laptop-hd.webp'
import imgAutomationMd from '../../../assets/images/ai-workflow-automation-laptop-md.webp'
import imgApps from '../../../assets/images/business-software-technology-hd.webp'
import imgAppsMd from '../../../assets/images/business-software-technology-md.webp'
import imgCloud from '../../../assets/images/cloud-enterprise-platform-hd.webp'
import imgCloudMd from '../../../assets/images/cloud-enterprise-platform-md.webp'

const slides = [
  { label: 'Applied AI', src: imgAi, md: imgAiMd, pos: '50% 50%' },
  { label: 'Intelligent Automation', src: imgAutomation, md: imgAutomationMd, pos: '50% 50%' },
  { label: 'Custom Applications', src: imgApps, md: imgAppsMd, pos: '50% 50%' },
  { label: 'Cloud & Enterprise', src: imgCloud, md: imgCloudMd, pos: '50% 50%' },
]
const DURATION = 6000

/**
 * Full-bleed sliding image hero. Each new slide wipes in from the right over
 * the previous one while it slowly settles from a zoom. The service strip at
 * the bottom doubles as the slide control, with a progress bar on the active one.
 */
export function Hero() {
  const section = useRef<HTMLElement>(null)
  const [cur, setCur] = useState(0)
  const [prev, setPrev] = useState(-1)
  const [paused, setPaused] = useState(false)

  // Decode every slide up front so a change never waits on a large photo.
  useEffect(() => {
    section.current?.querySelectorAll<HTMLImageElement>('[data-slide-img]').forEach((im) => void im.decode().catch(() => {}))
  }, [])

  const go = (i: number) => {
    if (i === cur) return
    setPrev(cur)
    setCur(i)
  }

  useEffect(() => {
    if (paused || prefersReducedMotion()) return
    const t = window.setTimeout(() => {
      setPrev(cur)
      setCur((cur + 1) % slides.length)
    }, DURATION)
    return () => window.clearTimeout(t)
  }, [cur, paused])

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('[data-hero="item"]', { y: 32, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: HERO_DELAY + 0.2 })
      // Content lifts away gently as you scroll past the hero
      gsap.to('[data-hero="copy"]', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={section} aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#1f1030] text-white">
      {/* Slides */}
      <div aria-hidden className="absolute inset-0 -z-20">
        {slides.map((s, i) => {
          const active = i === cur
          const behind = i === prev
          return (
            <div
              key={s.label}
              className="absolute inset-0 overflow-hidden"
              style={{
                zIndex: active ? 2 : behind ? 1 : 0,
                clipPath: active || behind ? 'inset(0 0 0 0)' : 'inset(0 0 0 100%)',
                transition: active ? 'clip-path 1.4s cubic-bezier(0.77, 0, 0.18, 1)' : 'none',
              }}
            >
              <img
                src={s.src}
                srcSet={`${s.md} 1200w, ${s.src} 2560w`}
                sizes="(min-width: 1024px) 100vw, 220vw"
                alt=""
                data-slide-img
                fetchPriority={i === 0 ? 'high' : 'low'}
                decoding="async"
                className="h-full w-full object-cover"
                style={{
                  objectPosition: s.pos,
                  transform: active ? 'scale(1)' : 'scale(1.14)',
                  transition: active ? `transform ${DURATION + 1400}ms cubic-bezier(0.22, 1, 0.36, 1)` : 'none',
                }}
              />
            </div>
          )
        })}
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#1f1030]/72 lg:bg-[#1f1030]/60" />

      <div data-hero="copy" className="container-x flex flex-1 flex-col justify-center pt-32 pb-12 sm:pt-36 lg:pt-40">
        <p data-hero="item" className="text-[0.7rem] font-bold tracking-[0.24em] text-white uppercase sm:text-[0.75rem]">
          Divasprik · Intelligence Beyond
        </p>
        <h1 id="hero-title" data-hero="item" className="mt-6 max-w-[22ch] font-display text-[clamp(2.3rem,1.2rem+4vw,4.6rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-white">
          {hero.h1Strong} <span className="serif-accent">{hero.h1Light}</span>
        </h1>
        <p data-hero="item" className="mt-6 max-w-2xl text-[1rem] leading-relaxed text-white/90 sm:mt-8 sm:text-[1.1rem]">
          {hero.intro}
        </p>
        <div data-hero="item" className="mt-9 flex flex-col gap-3 min-[460px]:flex-row min-[460px]:flex-wrap sm:mt-10 sm:gap-4">
          <Button size="lg" to={hero.primaryCta.to} icon={<ArrowRight className="h-4 w-4" />}>
            {hero.primaryCta.label}
          </Button>
          <Button size="lg" variant="light" to={hero.secondaryCta.to}>
            {hero.secondaryCta.label}
          </Button>
        </div>
      </div>

      {/* Slide controls: the four service pillars */}
      <div data-hero="item" className="border-t border-white/20" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div role="tablist" aria-label="Hero slides" className="container-x grid grid-cols-2 lg:grid-cols-4">
          {slides.map((s, i) => {
            const on = i === cur
            return (
              <button
                key={s.label}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => go(i)}
                className={`relative flex items-center gap-3 py-5 text-left text-sm font-semibold transition-colors sm:py-6 sm:text-[0.95rem] ${on ? 'text-white' : 'text-white/65 hover:text-white'}
                  ${i % 2 ? 'border-l border-white/20 pl-4 sm:pl-6' : ''} ${i > 0 ? 'lg:border-l lg:border-white/20 lg:pl-6' : ''} ${i < 2 ? 'border-b border-white/20 lg:border-b-0' : ''}`}
              >
                {/* progress bar */}
                <span aria-hidden className="absolute inset-x-0 top-[-1px] h-[2px] overflow-hidden">
                  {on && (
                    <span
                      key={`${cur}-${paused}`}
                      className="block h-full bg-magenta"
                      style={{ animation: paused ? 'none' : `hero-progress ${DURATION}ms linear forwards`, width: paused ? '100%' : undefined }}
                    />
                  )}
                </span>
                <span className={`text-xs font-bold tabular-nums ${on ? 'text-white' : 'text-white/50'}`}>0{i + 1}</span>
                {s.label}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
