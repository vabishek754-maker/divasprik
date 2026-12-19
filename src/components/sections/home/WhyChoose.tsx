import { ArrowRight, Globe2, Layers, Sparkles, type LucideIcon } from 'lucide-react'
import { whyChoose } from '../../../data/home'
import { SectionHeading } from '../../common/SectionHeading'
import { Button } from '../../common/Button'
import { ScrollReveal } from '../../animations/ScrollReveal'
import img from '../../../assets/images/ai-connected-services-globe-hd.webp'
import imgMd from '../../../assets/images/ai-connected-services-globe-md.webp'

const icons: LucideIcon[] = [Sparkles, Layers, Globe2]

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="relative bg-white py-24 sm:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <ScrollReveal variant="scale">
            {/* Shown whole (no crop or parallax zoom) because the picture contains text */}
            <img
              src={img}
              srcSet={`${imgMd} 1200w, ${img} 2560w`}
              sizes="(min-width: 1024px) 46vw, 92vw"
              alt="AI globe above a tablet, connecting automation, analytics, security, cloud and document services"
              width={2560}
              height={1707}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-[2rem] shadow-[var(--shadow-lift)]"
            />
          </ScrollReveal>
        </div>

        <div className="lg:col-span-6">
          <SectionHeading id="why-title" eyebrow="Why Divasprik" title={whyChoose.title} />
          <ScrollReveal stagger={0.1} className="mt-10 flex flex-col gap-4">
            {whyChoose.items.map((item, i) => {
              const Icon = icons[i]
              return (
                <article key={item.title} data-reveal-item className="flex gap-5 rounded-[1.5rem] border border-line bg-milk p-6 transition-colors hover:border-magenta/40">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-magenta text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">{item.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{item.body}</p>
                  </div>
                </article>
              )
            })}
          </ScrollReveal>
          <ScrollReveal delay={0.2} className="mt-10">
            <Button to={whyChoose.cta.to} icon={<ArrowRight className="h-4 w-4" />}>
              {whyChoose.cta.label}
            </Button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
