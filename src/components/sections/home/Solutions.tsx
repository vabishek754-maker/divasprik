import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../../../data/services'
import { SectionHeading, g, t } from '../../common/SectionHeading'
import { LiquidCard } from '../../common/LiquidCard'
import { ServiceIcon } from '../../common/ServiceIcon'
import { ParallaxImage } from '../../animations/ParallaxImage'
import imgAi from '../../../assets/images/ai-software-development.jpg'
import imgAutomation from '../../../assets/images/intelligent-automation.jpg'
import imgApps from '../../../assets/images/custom-application-development.jpg'
import imgCloud from '../../../assets/images/enterprise-cloud-solutions.jpg'
import { ScrollReveal } from '../../animations/ScrollReveal'

/** Asymmetric 12-col layout: wide, narrow / narrow, wide */
const images: Record<string, string> = {
  'ai-software-development': imgAi,
  'ai-workflow-automation': imgAutomation,
  'custom-application-development': imgApps,
  'enterprise-cloud-solutions': imgCloud,
}

const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

export function Solutions() {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="solutions-title"
            eyebrow="What we do"
            title={[t('Intelligent Solutions for a'), g('Smarter Tomorrow.')]}
            description="AI enterprise solutions engineered end to end: from AI software development and intelligent automation to custom applications and cloud-ready platforms."
          />
          <ScrollReveal variant="fade">
            <Link to="/products#solutions" className="group inline-flex items-center gap-2 font-semibold text-violet">
              All solutions
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
            </Link>
          </ScrollReveal>
        </div>

        <ScrollReveal stagger={0.12} variant="scale" className="mt-14 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-12">
          {services.map((s, i) => (
            <div key={s.id} data-reveal-item className={spans[i]}>
              <LiquidCard as="article" className="flex h-full flex-col p-3 sm:p-3.5">
                <ParallaxImage
                  src={images[s.id]}
                  alt=""
                  depth={14}
                  className={`rounded-[1.6rem] ${i % 3 === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
                />
                <div className="flex flex-1 flex-col px-4 pt-6 pb-4 sm:px-6 sm:pb-6">
                <div className="flex items-start justify-between gap-4">
                  <ServiceIcon name={s.icon} />
                  <span className="text-sm font-semibold text-muted tabular-nums">0{i + 1}</span>
                </div>
                <p className="t-eyebrow mt-6 !text-magenta">{s.short}</p>
                <h3 className="t-h3 mt-2">{s.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">{s.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.includes.slice(0, 3).map((inc) => (
                    <li key={inc} className="rounded-full border border-line bg-white/70 px-3 py-1 text-xs text-ink/75">
                      {inc}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/products#${s.id}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-violet after:absolute after:inset-0 after:content-['']"
                  aria-label={`Learn more about ${s.title}`}
                >
                  Learn More
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover/card:rotate-45" aria-hidden />
                </Link>
                </div>
              </LiquidCard>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  )
}
