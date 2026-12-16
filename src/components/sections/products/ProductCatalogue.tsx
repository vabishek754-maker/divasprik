import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Boxes } from 'lucide-react'
import { products, activeProductCategories } from '../../../data/products'
import { ProductCard } from '../../cards/ProductCard'
import { ProductCarousel } from '../../carousel/ProductCarousel'
import { SectionHeading, g, t } from '../../common/SectionHeading'
import { Button } from '../../common/Button'
import { ScrollReveal } from '../../animations/ScrollReveal'
import { EASE_LIQUID } from '../../../lib/animations'

/**
 * Filterable product grid. Only categories with at least one product appear
 * as filters. With no products published, it shows an honest in-development panel.
 */
export function ProductCatalogue() {
  const [cat, setCat] = useState<string>('All')
  const list = useMemo(() => (cat === 'All' ? products : products.filter((p) => p.category === cat)), [cat])

  if (!products.length) {
    return (
      <section id="catalogue" aria-labelledby="catalogue-title" className="relative py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading id="catalogue-title" eyebrow="Product catalogue" title={[t('Products'), g('in development.')]} />
          <ScrollReveal variant="scale" className="mt-12">
            <div className="glass-tint flex flex-col items-start gap-8 rounded-[var(--radius-5xl)] p-8 sm:p-12 md:flex-row md:items-center">
              <span className="bg-brand inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl text-white shadow-[var(--shadow-glow)]">
                <Boxes className="h-7 w-7" aria-hidden />
              </span>
              <div className="flex-1">
                <h3 className="t-h3">Our first products are being prepared.</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">
                  Product details will appear here as soon as they launch. Today, Divasprik designs and delivers tailored AI and enterprise solutions. Tell us about your challenge, and we can also keep you informed about upcoming products.
                </p>
              </div>
              <Button to="/contact?service=Others" icon={<ArrowRight className="h-4 w-4" />}>
                Register interest
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    )
  }

  const filters = ['All', ...activeProductCategories]

  return (
    <section id="catalogue" aria-labelledby="catalogue-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <ProductCarousel
          products={products.slice(0, 6)}
          header={<SectionHeading eyebrow="Featured" title={[t('Signature'), g('products.')]} />}
        />

        <div className="mt-24">
          <SectionHeading id="catalogue-title" eyebrow="Product catalogue" title={[t('Browse by'), g('category.')]} />
          {filters.length > 2 && (
            <div role="group" aria-label="Filter products by category" className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2">
              {filters.map((f) => {
                const on = f === cat
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setCat(f)}
                    className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${on ? 'text-white' : 'glass text-ink/75 hover:text-ink'}`}
                  >
                    {on && <motion.span layoutId="prod-filter" className="bg-brand absolute inset-0 -z-0 rounded-full" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                    <span className="relative">{f}</span>
                  </button>
                )
              })}
            </div>
          )}
          <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            <AnimatePresence mode="popLayout">
              {list.map((p) => (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: EASE_LIQUID }}
                >
                  <ProductCard product={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
