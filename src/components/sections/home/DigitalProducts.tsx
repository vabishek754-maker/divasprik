import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen, Contact, Landmark, MapPinned, MessageCircle, Sparkles, type LucideIcon } from 'lucide-react'
import { digitalProducts, HOME_LINKS, type HomeProduct, type ProductIcon, type ProductLink } from '../../../data/home'
import { SectionHeading } from '../../common/SectionHeading'
import { Button } from '../../common/Button'
import { ContactPopup } from '../../common/ContactPopup'
import { ScrollReveal } from '../../animations/ScrollReveal'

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
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-7 transition-[box-shadow,border-color] duration-500 hover:border-magenta/40 hover:shadow-[var(--shadow-lift)] sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${dev ? 'bg-lavender text-violet' : 'bg-magenta text-white'}`}>
          <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden />
        </span>
        <span className={`rounded-full px-3 py-1 text-[0.68rem] font-bold tracking-[0.14em] uppercase ${dev ? 'bg-lavender text-violet' : 'bg-blush text-magenta'}`}>
          {dev ? 'In development' : 'Live'}
        </span>
      </div>
      <h4 className="mt-6 font-display text-[1.3rem] leading-snug font-semibold tracking-[-0.025em] text-ink">{p.name}</h4>
      <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
      {p.links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {p.links.map((l, i) => (
            <ProductButton key={l.label} link={l} primary={i === 0} />
          ))}
        </div>
      )}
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
