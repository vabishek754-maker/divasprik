import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '../common/Logo'
import { mainNav, legalNav } from '../../data/navigation'
import { services } from '../../data/services'
import { products } from '../../data/products'
import { COMPANY } from '../../lib/constants'
import { scrollToTarget } from '../../lib/animations'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative mt-24 overflow-hidden bg-white sm:mt-32">
      <div className="divider-gradient" />

      <div className="container-x relative grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-muted">
            Divasprik builds custom software, AI automation and digital products for startups, SMEs and enterprises across India and around the world.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{COMPANY.experience}</p>
          <p className="serif-accent mt-6 text-xl text-violet">{COMPANY.footerVision}</p>
        </div>

        <nav aria-label="Footer: quick links" className="lg:col-span-2">
          <h2 className="t-eyebrow mb-5">Company</h2>
          <ul className="space-y-3 text-[0.95rem]">
            {mainNav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-ink/80 transition-colors hover:text-magenta">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer: services" className="lg:col-span-3">
          <h2 className="t-eyebrow mb-5">Services</h2>
          <ul className="space-y-3 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/products#${s.id}`} className="text-ink/80 transition-colors hover:text-magenta">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="t-eyebrow mt-8 mb-4">Products</h2>
          <ul className="space-y-3 text-[0.95rem]">
            {products.length ? (
              products.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <Link to={`/products/${p.slug}`} className="text-ink/80 transition-colors hover:text-magenta">
                    {p.name}
                  </Link>
                </li>
              ))
            ) : (
              <li>
                <Link to="/products" className="text-ink/80 transition-colors hover:text-magenta">
                  Product catalogue
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="t-eyebrow mb-5">Get in touch</h2>
          <ul className="space-y-4 text-[0.95rem]">
            <li>
              <a href={`mailto:${COMPANY.email}`} className="group inline-flex items-center gap-3 text-ink/80 hover:text-magenta">
                <Mail className="h-4 w-4 text-magenta" aria-hidden />
                {COMPANY.email}
              </a>
            </li>
            <li>
              <a href={COMPANY.phoneHref} className="group inline-flex items-center gap-3 text-ink/80 hover:text-magenta">
                <Phone className="h-4 w-4 text-magenta" aria-hidden />
                {COMPANY.phoneDisplay}
              </a>
            </li>
            <li className="inline-flex items-start gap-3 text-ink/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-magenta" aria-hidden />
              {COMPANY.location.display}
            </li>
          </ul>
          {COMPANY.social.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {COMPANY.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="glass inline-flex rounded-full px-4 py-2 text-sm">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="container-x relative">
        <div className="flex flex-col-reverse items-start justify-between gap-6 border-t border-line py-8 text-sm text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {legalNav.map((l) => (
              <Link key={l.to} to={l.to} className="transition-colors hover:text-magenta">
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => scrollToTarget(0, 0)}
              className="group inline-flex items-center gap-2 font-medium text-violet"
              aria-label="Back to top"
            >
              <span className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-soft transition-shadow group-hover:shadow-[var(--shadow-glow)]">
                <ArrowUp className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-8" aria-hidden />
                <ArrowUp className="absolute h-4 w-4 translate-y-8 transition-transform duration-500 group-hover:translate-y-0" aria-hidden />
              </span>
              Top
            </button>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden className="container-x relative -mb-[0.22em] select-none overflow-hidden">
        <p className="text-gradient text-center text-[clamp(4rem,17vw,16rem)] leading-none font-bold tracking-[-0.06em] opacity-[0.14]">Divasprik</p>
      </div>
    </footer>
  )
}
