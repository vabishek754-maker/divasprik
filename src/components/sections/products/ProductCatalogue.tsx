import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { products, activeProductCategories } from '../../../data/products'
import { ProductCard } from '../../cards/ProductCard'
import { ProductCarousel } from '../../carousel/ProductCarousel'
import { SectionHeading, g, t } from '../../common/SectionHeading'
import { EASE_LIQUID } from '../../../lib/animations'
import { DigitalProducts } from '../home/DigitalProducts'

/**
 * Filterable product grid. Only categories with at least one product appear
 * as filters. With no catalogue entries, it shows the live product cards from the home page.
 */
export function ProductCatalogue() {
  const [cat, setCat] = useState<string>('All')
  const list = useMemo(() => (cat === 'All' ? products : products.filter((p) => p.category === cat)), [cat])

  // No catalogue entries yet: show the live Divasprik products (logos, links) from the home page data
  if (!products.length) {
    return (
      <div id="catalogue">
        <DigitalProducts />
      </div>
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
