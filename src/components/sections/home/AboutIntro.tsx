import { ArrowRight } from 'lucide-react'
import { Button } from '../../common/Button'
import { TextReveal } from '../../animations/TextReveal'
import { ScrollReveal } from '../../animations/ScrollReveal'
import { ParallaxImage } from '../../animations/ParallaxImage'
import teamImg from '../../../assets/images/divasprik-team-meeting.jpg'

export function AboutIntro() {
  return (
    <section aria-labelledby="about-intro-title" className="relative py-24 sm:py-32 lg:py-40">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <ScrollReveal variant="fade" className="flex items-center gap-3">
            <span className="bg-brand h-px w-8" aria-hidden />
            <span className="t-eyebrow">Who we are</span>
          </ScrollReveal>
          <TextReveal
            id="about-intro-title"
            className="t-h1 mt-6"
            text={[
              { text: 'Technology with' },
              { text: 'Purpose.', className: 'serif-accent text-gradient' },
              { text: 'Intelligence with' },
              { text: 'Impact.', className: 'serif-accent text-gradient' },
            ]}
          />
          <ScrollReveal delay={0.15}>
            <p className="t-lead mt-8 max-w-xl">
              At Divasprik, we believe technology should do more than solve problems. It should unlock possibilities, simplify complexity, and create meaningful business transformation.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.25} stagger={0.08} className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ['India', 'Coimbatore base'],
              ['Global', 'Client outlook'],
              ['AI', 'Applied practically'],
              ['End to end', 'Delivery model'],
            ].map(([k, v]) => (
              <div key={k} data-reveal-item className="border-l-2 border-magenta/30 pl-4">
                <p className="text-lg font-bold tracking-[-0.02em] text-ink">{k}</p>
                <p className="text-sm text-muted">{v}</p>
              </div>
            ))}
          </ScrollReveal>
          <ScrollReveal delay={0.3} className="mt-11">
            <Button to="/about" variant="secondary" icon={<ArrowRight className="h-4 w-4" />}>
              Explore About
            </Button>
          </ScrollReveal>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:col-span-5">
          <ParallaxImage
            src={teamImg}
            alt="The Divasprik team reviewing an analytics dashboard together"
            depth={10}
            className="mx-auto aspect-[4/5] w-full max-w-md rounded-[2rem] shadow-[var(--shadow-lift)]"
            imgClassName="object-[30%_50%]"
          />
          <ScrollReveal variant="up" delay={0.3} className="glass relative z-10 -mt-14 ml-auto w-[88%] rounded-2xl px-5 py-4 text-sm leading-relaxed text-ink/85 sm:-mr-6">
            <span className="font-semibold text-violet">Engineering discipline meets applied AI.</span> Each technology is applied to a defined business problem, not chosen for novelty.
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
