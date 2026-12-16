import { Eye, Target } from 'lucide-react'
import { LiquidCard } from '../../common/LiquidCard'
import { ScrollReveal } from '../../animations/ScrollReveal'

/**
 * Mission: the company's published mission (divasprik.com/about).
 * Vision: proposed copy, combined with the published vision line. Confirm it
 * with the company before you publish (see README › Content approval).
 */
const cards = [
  {
    icon: Target,
    label: 'Our Mission',
    title: 'Help companies ship faster, automate smarter and scale with confidence.',
    body: 'We deliver intelligent technology solutions that address real business challenges, with each technology applied to a defined problem.',
  },
  {
    icon: Eye,
    label: 'Our Vision',
    title: 'Enable businesses to achieve more through innovation, intelligent systems and emerging technologies.',
    body: 'Guided by a simple principle that has defined Divasprik from the start: quality and best service.',
  },
]

export function MissionVision() {
  return (
    <section aria-label="Mission and vision" className="relative py-16 sm:py-24">
      <div className="container-x">
        <ScrollReveal stagger={0.15} variant="scale" className="grid gap-6 md:grid-cols-2">
          {cards.map((c, i) => {
            const Icon = c.icon
            return (
              <div key={c.label} data-reveal-item className={i === 1 ? 'md:mt-16' : ''}>
                <LiquidCard className="h-full p-8 sm:p-11">
                  <div className="relative">
                    <span className="bg-brand inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-[var(--shadow-glow)]">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h2 className="t-eyebrow mt-8">{c.label}</h2>
                    <p className="mt-4 text-[clamp(1.4rem,1.1rem+1vw,2rem)] leading-snug font-bold tracking-[-0.03em]">{c.title}</p>
                    <p className="mt-5 leading-relaxed text-muted">{c.body}</p>
                  </div>
                </LiquidCard>
              </div>
            )
          })}
        </ScrollReveal>
      </div>
    </section>
  )
}
