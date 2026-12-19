import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { technologies } from '../../../data/services'
import { SectionHeading, g, t } from '../../common/SectionHeading'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { EASE_LIQUID } from '../../../lib/animations'
import imgAi from '../../../assets/images/ai-connected-services-globe-md.webp'
import imgMl from '../../../assets/images/ai-software-engineering-md.webp'
import imgAutomation from '../../../assets/images/workflow-automation-integrations-md.webp'
import imgApps from '../../../assets/images/mobile-app-development-md.webp'
import imgData from '../../../assets/images/business-software-technology-md.webp'
import imgCloud from '../../../assets/images/secure-cloud-platform-md.webp'

const techImages: Record<string, string> = {
  ai: imgAi,
  ml: imgMl,
  automation: imgAutomation,
  software: imgApps,
  data: imgData,
  cloud: imgCloud,
}

/**
 * Image orbit: a round photo at the centre crossfades to the selected
 * capability, and each capability sits on the ring as a small round image.
 */
function ImageOrbit({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const n = technologies.length
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="200" cy="200" r="150" fill="none" stroke="#A62EAD" strokeOpacity="0.3" strokeDasharray="3 6" />
        {technologies.map((_, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2
          return (
            <line key={i} x1="200" y1="200" x2={200 + Math.cos(a) * 150} y2={200 + Math.sin(a) * 150} stroke="#D72A91" strokeOpacity={i === active ? 0.9 : 0.14} strokeWidth={i === active ? 2 : 1} style={{ transition: 'all .5s' }} />
          )
        })}
      </svg>

      {/* Centre image, crossfading per capability */}
      <div className="absolute top-1/2 left-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[6px] border-white bg-lavender shadow-[0_30px_60px_-25px_rgb(75_33_109_/_0.45)] outline outline-2 outline-offset-4 outline-magenta">
        {technologies.map((tech, i) => (
          <img
            key={tech.id}
            src={techImages[tech.id]}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-[var(--ease-liquid)]"
            style={{ opacity: i === active ? 1 : 0, transform: i === active ? 'scale(1)' : 'scale(1.12)' }}
          />
        ))}
      </div>

      {/* Ring nodes as round thumbnails */}
      {technologies.map((tech, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2
        const on = i === active
        return (
          <button
            key={tech.id}
            type="button"
            tabIndex={-1}
            onClick={() => onSelect(i)}
            aria-hidden
            className={`absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[3px] transition-all duration-500 sm:h-14 sm:w-14 ${on ? 'scale-125 border-magenta shadow-[var(--shadow-lift)]' : 'border-white opacity-80 shadow-[var(--shadow-soft)] hover:opacity-100'}`}
            style={{ left: `${50 + Math.cos(a) * 37.5}%`, top: `${50 + Math.sin(a) * 37.5}%` }}
          >
            <img src={techImages[tech.id]} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        )
      })}
    </div>
  )
}

export function Innovation() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const timer = useRef<number | undefined>(undefined)

  // Auto-cycle until the visitor interacts
  useEffect(() => {
    if (paused || reduced) return
    timer.current = window.setInterval(() => setActive((a) => (a + 1) % technologies.length), 3800)
    return () => window.clearInterval(timer.current)
  }, [paused, reduced])

  const select = (i: number) => {
    setPaused(true)
    setActive(i)
  }

  return (
    <section aria-labelledby="innovation-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            as="p"
            id="innovation-title"
            eyebrow="Technology ecosystem"
            title={[t('Where Intelligence Meets'), g('Innovation.')]}
            description="Six disciplines orbit one core idea: intelligence applied to real business problems. Select a capability to explore it."
          />

          <div role="tablist" aria-label="Technology capabilities" aria-orientation="vertical" className="mt-10 flex flex-col gap-1.5">
            {technologies.map((tech, i) => {
              const on = i === active
              return (
                <button
                  key={tech.id}
                  role="tab"
                  id={`tech-tab-${tech.id}`}
                  aria-selected={on}
                  aria-controls="tech-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  onMouseEnter={() => select(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                      e.preventDefault()
                      const n = (i + 1) % technologies.length
                      select(n)
                      document.getElementById(`tech-tab-${technologies[n].id}`)?.focus()
                    }
                    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                      e.preventDefault()
                      const n = (i - 1 + technologies.length) % technologies.length
                      select(n)
                      document.getElementById(`tech-tab-${technologies[n].id}`)?.focus()
                    }
                  }}
                  className={`group relative flex items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-all duration-500 ${on ? 'glass' : 'hover:bg-white/60'}`}
                >
                  <span className={`text-xs font-bold tabular-nums transition-colors ${on ? 'text-magenta' : 'text-muted'}`}>0{i + 1}</span>
                  <span className={`text-[1.05rem] font-semibold tracking-[-0.01em] transition-colors ${on ? 'text-ink' : 'text-ink/60'}`}>{tech.label}</span>
                  <span aria-hidden className={`bg-brand ml-auto h-2 w-2 rounded-full transition-all duration-500 ${on ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
                </button>
              )
            })}
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative mx-auto aspect-square w-full max-w-[640px]">
            <ImageOrbit active={active} onSelect={select} />
          </div>
          <div id="tech-panel" role="tabpanel" aria-labelledby={`tech-tab-${technologies[active].id}`} aria-live="polite" className="glass relative z-10 mx-auto mt-6 max-w-md rounded-3xl p-6 sm:mt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE_LIQUID }}
              >
                <p className="text-gradient text-lg font-bold">{technologies[active].label}</p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{technologies[active].body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
