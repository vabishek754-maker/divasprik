import { useId, useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { aiSolutions } from '../../../data/home'
import { SectionHeading } from '../../common/SectionHeading'
import { Button } from '../../common/Button'
import { ScrollReveal } from '../../animations/ScrollReveal'
import { ParallaxImage } from '../../animations/ParallaxImage'
import img from '../../../assets/images/ai-software-engineering-hd.webp'

/** H2 with three H3 dropdowns (accordion). The first one starts open. */
export function AiSolutions() {
  const [open, setOpen] = useState(0)
  const uid = useId()

  return (
    <section id="ai-solutions" aria-labelledby="ai-solutions-title" className="relative py-24 sm:py-32">
      <div className="container-x grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading id="ai-solutions-title" eyebrow="AI solutions" title={aiSolutions.title} description={aiSolutions.intro} />

          <ScrollReveal stagger={0.08} className="mt-10 border-t border-line">
            {aiSolutions.items.map((item, i) => {
              const isOpen = open === i
              const panelId = `${uid}-panel-${i}`
              const btnId = `${uid}-btn-${i}`
              return (
                <div key={item.title} data-reveal-item className="border-b border-line">
                  <h3 className="!font-sans">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="group flex w-full items-center gap-4 py-6 text-left"
                    >
                      <span className={`text-sm font-bold tabular-nums transition-colors ${isOpen ? 'text-magenta' : 'text-muted'}`}>0{i + 1}</span>
                      <span className={`flex-1 font-display text-[1.2rem] font-semibold tracking-[-0.02em] transition-colors sm:text-[1.35rem] ${isOpen ? 'text-ink' : 'text-ink/75 group-hover:text-ink'}`}>
                        {item.title}
                      </span>
                      <span
                        aria-hidden
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${isOpen ? 'rotate-45 border-magenta bg-magenta text-white' : 'border-line text-ink group-hover:border-magenta group-hover:text-magenta'}`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-liquid)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl pr-14 pb-7 pl-9 leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="mt-10">
            <Button to={aiSolutions.cta.to} icon={<ArrowRight className="h-4 w-4" />}>
              {aiSolutions.cta.label}
            </Button>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <ParallaxImage
            src={img}
            alt="Robotic hand typing on a laptop in a data centre, representing AI-powered software engineering"
            depth={10}
            className="aspect-[4/3] w-full rounded-[2rem] shadow-[var(--shadow-lift)] lg:aspect-square"
            imgClassName="object-[68%_50%]"
          />
        </div>
      </div>
    </section>
  )
}
