import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen, Contact, Landmark, MapPinned, MessageCircle, Sparkles, type LucideIcon } from 'lucide-react'
import { digitalProducts, HOME_LINKS, type HomeProduct, type ProductIcon, type ProductLink } from '../../../data/home'
import { SectionHeading } from '../../common/SectionHeading'
import { Button } from '../../common/Button'
import { ContactPopup } from '../../common/ContactPopup'
import { ScrollReveal } from '../../animations/ScrollReveal'
import { ProductArt, hasProductArt } from './ProductArt'

const icons: Record<ProductIcon, LucideIcon> = {
  card: Contact,
  whatsapp: MessageCircle,
  book: BookOpen,
  temple: Landmark,
  meta: Sparkles,
  gps: MapPinned,
}

function ProductButton({ link, primary }: { link: ProductLink; primary: boolean }) {
  const cls = `inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-colors ${
    primary ? 'bg-magenta text-white hover:bg-violet' : 'border border-ink/15 text-ink hover:border-magenta hover:text-magenta'
  }`
  // Unknown URL (TODO in data/home.ts): fall back to the contact page so the button still works
  if (!link.href) {
    return (
      <Link to={HOME_LINKS.contact} className={cls}>
        {link.label}
      </Link>
    )
  }
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {link.label}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
    </a>
  )
}

function ProductCard({ p, dev = false }: { p: HomeProduct; dev?: boolean }) {
  const Icon = icons[p.icon]
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-4 transition-[box-shadow,border-color] duration-500 hover:border-magenta/40 hover:shadow-[var(--shadow-lift)] sm:p-5">
      {/* Brand panel: the product logo, else a brand illustration, else its icon */}
      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-[1.35rem] border border-line bg-milk sm:h-44" style={{ backgroundColor: p.logoBg }}>
        {p.logo ? (
          <img
            src={p.logo}
            alt={`${p.name} logo`}
            loading="lazy"
            decoding="async"
            className={`${p.logoBg ? 'h-full w-full' : 'max-h-[80%] max-w-[72%]'} object-contain transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.05]`}
          />
        ) : hasProductArt(p.icon) ? (
          <div className="mt-7 h-[68%] w-[62%] sm:mt-0 sm:h-[78%] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-1 group-hover:scale-[1.04]">
            <ProductArt icon={p.icon} />
          </div>
        ) : (
          <span className={`inline-flex h-20 w-20 items-center justify-center rounded-[1.4rem] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.05] ${dev ? 'bg-violet text-white' : 'bg-magenta text-white'}`}>
            <Icon className="h-9 w-9" strokeWidth={1.6} aria-hidden />
          </span>
        )}
        <span className={`absolute top-3.5 right-3.5 rounded-full px-3 py-1 text-[0.66rem] font-bold tracking-[0.14em] uppercase ${dev ? 'bg-lavender text-violet' : 'bg-white text-magenta shadow-[var(--shadow-soft)]'}`}>
          {dev ? 'In development' : 'Live'}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3 pt-6 pb-3 sm:px-4">
      <h4 className="font-display text-[1.3rem] leading-snug font-semibold tracking-[-0.025em] text-ink">{p.name}</h4>
      <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
      {p.links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {p.links.map((l, i) => (
            <ProductButton key={l.label} link={l} primary={i === 0} />
          ))}
        </div>
      )}
      </div>
    </article>
  )
}

export function DigitalProducts() {
  const [popup, setPopup] = useState(false)
  const close = useCallback(() => setPopup(false), [])

  return (
    <section id="products" aria-labelledby="products-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="products-title" eyebrow="Products" title={digitalProducts.title} description={digitalProducts.intro} />

        <h3 className="t-h3 mt-14 sm:mt-16">{digitalProducts.liveTitle}</h3>
        <ScrollReveal stagger={0.1} className="mt-6 grid gap-5 sm:gap-6 md:grid-cols-2">
          {digitalProducts.live.map((p) => (
            <div key={p.name} data-reveal-item>
              <ProductCard p={p} />
            </div>
          ))}
        </ScrollReveal>

        <h3 className="t-h3 mt-16 sm:mt-20">{digitalProducts.devTitle}</h3>
        <ScrollReveal stagger={0.1} className="mt-6 grid gap-5 sm:gap-6 md:grid-cols-2">
          {digitalProducts.dev.map((p) => (
            <div key={p.name} data-reveal-item>
              <ProductCard p={p} dev />
            </div>
          ))}
        </ScrollReveal>

        <ScrollReveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-violet p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <p className="max-w-xl font-display text-[1.35rem] leading-snug font-semibold tracking-[-0.025em] sm:text-[1.6rem]">
            Have a product idea? We design, build and launch SaaS products end to end.
          </p>
          <Button variant="light" onClick={() => setPopup(true)} icon={<ArrowUpRight className="h-4 w-4" />}>
            {digitalProducts.cta}
          </Button>
        </ScrollReveal>
      </div>
      <ContactPopup open={popup} onClose={close} />
    </section>
  )
}
