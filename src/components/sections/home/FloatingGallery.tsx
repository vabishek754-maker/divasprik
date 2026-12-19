import { useLayoutEffect, useRef, type PointerEvent } from 'react'
import { gsap } from '../../../lib/animations'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import imgRobot from '../../../assets/images/ai-software-engineering-md.webp'
import imgFlow from '../../../assets/images/workflow-automation-integrations-md.webp'
import imgApps from '../../../assets/images/mobile-app-development-md.webp'
import imgSecure from '../../../assets/images/secure-cloud-platform-md.webp'
import imgGlobal from '../../../assets/images/global-digital-solutions-md.webp'
import imgGlobe from '../../../assets/images/ai-connected-services-globe-md.webp'
import imgDash from '../../../assets/images/ai-workflow-automation-laptop-md.webp'
import imgHands from '../../../assets/images/business-software-technology-md.webp'
import imgPlatform from '../../../assets/images/cloud-enterprise-platform-md.webp'
import imgTeam from '../../../assets/images/divasprik-team-meeting.jpg'

/**
 * Floating cards in 3D space. Position, size and depth are in % of the stage so
 * the composition scales from phones to wide screens. `depth` drives both the
 * translateZ and the scroll parallax speed, so near cards move more.
 */
const cards = [
  { src: imgHands, label: 'Business Software', cls: 'left-[18%] top-[16%] w-[64%] aspect-[16/10] sm:left-[26%] sm:w-[48%]', depth: 60, float: '0s', rot: -4 },
  { src: imgRobot, label: 'AI Software', cls: 'left-[5%] top-[4%] w-[30%] aspect-[4/5] sm:left-[4%] sm:w-[22%]', depth: 140, float: '-2s', rot: -10 },
  { src: imgPlatform, label: 'Cloud', cls: 'right-[5%] top-[2%] w-[27%] aspect-[4/5] sm:right-[5%] sm:w-[19%]', depth: 110, float: '-4s', rot: 9 },
  { src: imgApps, label: 'Applications', cls: 'left-[4%] bottom-[2%] w-[30%] aspect-[4/5] sm:left-[13%] sm:w-[17%]', depth: 180, float: '-6s', rot: 7 },
  { src: imgFlow, label: 'Automation', cls: 'right-[2%] bottom-[4%] w-[34%] aspect-[4/5] sm:right-[14%] sm:w-[20%]', depth: 160, float: '-3s', rot: -8 },
]

const railA = [imgGlobal, imgDash, imgSecure, imgTeam, imgApps, imgGlobe]
const railB = [imgFlow, imgPlatform, imgRobot, imgHands, imgGlobal, imgDash]

function Rail({ images, dir }: { images: string[]; dir: 1 | -1 }) {
  return (
    <div data-rail={dir} className="flex w-max gap-4 sm:gap-6" style={{ transform: `translateX(${dir === 1 ? '-25%' : '0%'})` }}>
      {[...images, ...images].map((src, i) => (
        <div key={i} className="relative h-40 w-64 shrink-0 overflow-hidden rounded-2xl sm:h-56 sm:w-[22rem] lg:h-64 lg:w-[26rem]">
          <img src={src} alt="" decoding="async" className="h-full w-full object-cover" />
        </div>
      ))}
    </div>
  )
}

export function FloatingGallery() {
  const root = useRef<HTMLElement>(null)
  const scene = useRef<HTMLDivElement>(null)

  // Pointer tilt: the whole scene rotates a few degrees toward the cursor.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = scene.current
    if (!el || e.pointerType !== 'mouse' || prefersReducedMotion()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    gsap.to(el, { rotateY: x * 14, rotateX: -y * 10, duration: 1.2, ease: 'power3.out' })
  }
  const onLeave = () => scene.current && gsap.to(scene.current, { rotateY: 0, rotateX: 0, duration: 1.4, ease: 'power3.out' })

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return
    const ctx = gsap.context(() => {
      // Cards rise into place from deep in the scene
      gsap.from('[data-card]', {
        z: -600,
        opacity: 0,
        duration: 1.6,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '[data-stage]', start: 'top 80%', once: true },
      })
      // Depth parallax while scrolling: nearer cards travel further
      gsap.utils.toArray<HTMLElement>('[data-depth]').forEach((el) => {
        const d = Number(el.dataset.depth)
        gsap.fromTo(el, { yPercent: d / 6 }, { yPercent: -d / 6, ease: 'none', scrollTrigger: { trigger: '[data-stage]', start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      // Image rails slide in opposite directions with scroll
      gsap.fromTo('[data-rail="1"]', { xPercent: -25 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '[data-rails]', start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.fromTo('[data-rail="-1"]', { xPercent: 0 }, { xPercent: -25, ease: 'none', scrollTrigger: { trigger: '[data-rails]', start: 'top bottom', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} aria-labelledby="gallery-title" className="relative overflow-hidden bg-[#1f1030] py-24 text-white sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="t-eyebrow !text-white/70">Our world</p>
          <p id="gallery-title" className="t-h1 mt-5 text-white">
            Where ideas take <em className="serif-accent text-magenta">shape.</em>
          </p>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Applied AI, intelligent automation, custom applications and cloud platforms, crafted as one connected experience.
          </p>
        </div>

        {/* 3D floating stage */}
        <div
          data-stage
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="relative mx-auto mt-14 h-[26rem] max-w-6xl sm:mt-20 sm:h-[34rem] lg:h-[40rem]"
          style={{ perspective: '1400px' }}
        >
          <div ref={scene} className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
            {cards.map((c) => (
              <div key={c.label} data-depth={c.depth} className={`absolute ${c.cls}`} style={{ transformStyle: 'preserve-3d' }}>
                <div data-card style={{ transform: `translateZ(${c.depth}px) rotate(${c.rot}deg)`, transformStyle: 'preserve-3d' }} className="h-full w-full">
                  <div className="h-full w-full animate-float" style={{ animationDelay: c.float, animationDuration: `${7 + c.depth / 40}s` }}>
                    <figure className="relative h-full w-full overflow-hidden rounded-2xl border border-white/15 shadow-[0_40px_80px_-30px_rgb(0_0_0_/_0.7)] sm:rounded-3xl">
                      <img src={c.src} alt="" decoding="async" className="h-full w-full object-cover" />
                      <figcaption className="absolute bottom-2 left-2 rounded-full bg-white px-2.5 py-1 text-[0.6rem] font-bold tracking-wide text-ink sm:bottom-3 sm:left-3 sm:px-3 sm:text-xs">
                        {c.label}
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sliding image rails */}
      <div data-rails aria-hidden className="mt-16 flex flex-col gap-4 sm:mt-24 sm:gap-6">
        <Rail images={railA} dir={1} />
        <Rail images={railB} dir={-1} />
      </div>
    </section>
  )
}
