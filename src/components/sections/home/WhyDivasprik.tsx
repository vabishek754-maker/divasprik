import { Compass, Layers, Lightbulb, RefreshCcw, Users, Zap, type LucideIcon } from 'lucide-react'
import { SectionHeading, s, t } from '../../common/SectionHeading'
import { ScrollReveal } from '../../animations/ScrollReveal'

const points: { icon: LucideIcon; title: string; body: string; cls: string }[] = [
  {
    icon: Lightbulb,
    title: 'Innovation-driven engineering',
    body: 'Practical AI expertise in automation, prediction and intelligent search, combined with dependable software engineering.',
    cls: 'lg:col-span-7 lg:row-span-2',
  },
  { icon: Compass, title: 'Business-oriented AI solutions', body: 'Each technology is applied to a defined business problem, not chosen for novelty.', cls: 'lg:col-span-5' },
  { icon: Layers, title: 'Scalable enterprise architecture', body: 'Secure architecture and long-term scalability, with security from day one.', cls: 'lg:col-span-5' },
  { icon: Zap, title: 'Intelligent automation', body: 'Automation that removes repetitive work, with efficiency gains measured from the first release.', cls: 'lg:col-span-4' },
  { icon: Users, title: 'Customer-focused development', body: 'One accountable partner for discovery, design, development, deployment and support.', cls: 'lg:col-span-4' },
  { icon: RefreshCcw, title: 'Continuous technological evolution', body: 'Model evaluation, monitoring and continuous improvement long after launch.', cls: 'lg:col-span-4' },
]

export function WhyDivasprik() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-x relative">
        <SectionHeading
          id="why-title"
          eyebrow="Why Divasprik"
          title={[t('Built to Think Ahead.'), s('Designed to Deliver.')]}
          description="A reliable software partner for ambitious businesses, based in Coimbatore with a global outlook."
        />

        <ScrollReveal stagger={0.09} className="mt-14 grid auto-rows-[minmax(0,auto)] gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
          {points.map((p, i) => {
            const Icon = p.icon
            const hero = i === 0
            return (
              <article
                key={p.title}
                data-reveal-item
                className={`group relative overflow-hidden rounded-[var(--radius-4xl)] p-7 transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] sm:p-8 ${p.cls} ${hero ? 'bg-brand text-white sm:col-span-2 lg:col-span-7' : 'glass'}`}
              >
                {hero && (
                  <>
                    <svg aria-hidden viewBox="0 0 200 200" className="absolute -right-6 -bottom-6 h-56 w-56 opacity-25 animate-spin-slow">
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="2 6" />
                      <circle cx="100" cy="100" r="55" fill="none" stroke="#fff" strokeWidth="1" />
                      <circle cx="180" cy="100" r="5" fill="#fff" />
                      <circle cx="100" cy="45" r="4" fill="#fff" />
                    </svg>
                  </>
                )}
                <span className={`relative inline-flex h-12 w-12 items-center justify-center rounded-2xl ${hero ? 'bg-white/20 text-white' : 'bg-soft text-magenta'}`}>
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className={`relative mt-6 font-bold tracking-[-0.025em] ${hero ? 'max-w-md text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-tight' : 'text-[1.2rem]'}`}>{p.title}</h3>
                <p className={`relative mt-3 leading-relaxed ${hero ? 'max-w-md text-white/85' : 'text-muted'}`}>{p.body}</p>
              </article>
            )
          })}
        </ScrollReveal>
      </div>
    </section>
  )
}
