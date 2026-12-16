import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from 'lucide-react'
import { SEO } from '../seo/SEO'
import { routeMeta } from '../seo/routeMeta'
import { breadcrumbLd, organizationLd } from '../seo/structuredData'
import { COMPANY } from '../lib/constants'
import { PageHero } from '../components/sections/shared/PageHero'
import { ContactForm } from '../components/sections/contact/ContactForm'
import { LocationMap } from '../components/sections/contact/LocationMap'
import { ScrollReveal } from '../components/animations/ScrollReveal'
import { LiquidCard } from '../components/common/LiquidCard'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
]

export default function Contact() {
  const m = routeMeta.contact
  const info: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
    { icon: Mail, label: 'Business email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { icon: Phone, label: 'Business phone', value: COMPANY.phoneDisplay, href: COMPANY.phoneHref },
    { icon: MapPin, label: 'Office location', value: COMPANY.location.display },
    { icon: Clock, label: 'Response time', value: COMPANY.hours ?? COMPANY.responseTime },
  ]

  return (
    <>
      <SEO title={m.title} description={m.description} path={m.path} jsonLd={[organizationLd(), breadcrumbLd(crumbs)]} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Contact"
        title={[{ text: 'Your Next Big Idea' }, { text: 'Starts Here.', className: 'serif-accent text-gradient' }]}
        description="Tell us about your business challenge. Our team is ready to explore how intelligent technology can help."
      />

      <section id="book" aria-label="Contact details and enquiry form" className="relative pb-8">
        <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-10">
          <ScrollReveal stagger={0.08} className="flex flex-col gap-4 lg:col-span-4">
            {info.map((it) => {
              const Icon = it.icon
              const content = (
                <>
                  <span className="bg-soft inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-magenta">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold tracking-[0.14em] text-muted uppercase">{it.label}</span>
                    <span className="mt-1 block font-semibold break-words text-ink">{it.value}</span>
                  </span>
                </>
              )
              return (
                <div key={it.label} data-reveal-item>
                  <LiquidCard tilt={false} className="p-5">
                    {it.href ? (
                      <a href={it.href} className="flex items-center gap-4 after:absolute after:inset-0">
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4">{content}</div>
                    )}
                  </LiquidCard>
                </div>
              )
            })}
            {COMPANY.whatsapp && (
              <a
                data-reveal-item
                href={`https://wa.me/${COMPANY.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#1f9d55] font-semibold text-white"
              >
                <MessageCircle className="h-5 w-5" aria-hidden /> Chat on WhatsApp
              </a>
            )}
          </ScrollReveal>

          <ScrollReveal variant="up" delay={0.1} className="lg:col-span-8">
            <div className="glass relative rounded-[var(--radius-5xl)] p-6 sm:p-10">
              <h2 className="t-h3">Tell us about your project</h2>
              <p className="mt-2 mb-8 text-muted">{COMPANY.responseTime}</p>
              <ContactForm />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <LocationMap />
    </>
  )
}
