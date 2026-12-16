import { Check } from 'lucide-react'
import { services } from '../../../data/services'
import { COMPANY } from '../../../lib/constants'
import { SectionHeading, g, t } from '../../common/SectionHeading'
import { ServiceIcon } from '../../common/ServiceIcon'
import { ScrollReveal } from '../../animations/ScrollReveal'

export function Expertise() {
  return (
    <section aria-labelledby="expertise-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="expertise-title"
          eyebrow="Our expertise"
          title={[t('Capabilities across the'), g('full product lifecycle.')]}
          description="Four service lines, delivered by one team: from AI software development and intelligent automation to custom applications and enterprise cloud."
        />

        <ScrollReveal stagger={0.1} className="mt-14 grid border-t border-line md:grid-cols-2">
          {services.map((s, i) => (
            <article
              key={s.id}
              data-reveal-item
              className={`group relative border-b border-line py-10 md:px-10 ${i % 2 === 0 ? 'md:border-r md:pl-0' : 'md:pr-0'}`}
            >
              <div className="flex items-center gap-5">
                <ServiceIcon name={s.icon} className="transition-transform duration-500 group-hover:-rotate-6" />
                <h3 className="t-h3">{s.title}</h3>
              </div>
              <ul className="mt-6 space-y-2.5">
                {s.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 text-[0.97rem] text-ink/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-magenta" aria-hidden />
                    {inc}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </ScrollReveal>

        <ScrollReveal className="mt-14">
          <p className="t-eyebrow">Industries we serve</p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {COMPANY.industries.map((ind) => (
              <li key={ind} className="glass rounded-full px-5 py-2.5 text-sm font-semibold text-ink">
                {ind}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  )
}
