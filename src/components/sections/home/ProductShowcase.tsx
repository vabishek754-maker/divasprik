import { ArrowRight } from 'lucide-react'
import { products } from '../../../data/products'
import { ProductCarousel } from '../../carousel/ProductCarousel'
import { SectionHeading, g, t } from '../../common/SectionHeading'
import { Button } from '../../common/Button'
import { ScrollReveal } from '../../animations/ScrollReveal'
import appsImg from '../../../assets/images/custom-application-development.jpg'

/**
 * Shows genuine products in a carousel. While none are published, it shows an
 * honest "in development" panel instead of invented products.
 */
export function ProductShowcase() {
  const heading = (
    <SectionHeading
      eyebrow="Products"
      title={[t('Explore Our'), g('Intelligent Products.')]}
      description={products.length ? 'Purpose-built technology that simplifies operations and unlocks new capabilities.' : undefined}
    />
  )

  return (
    <section aria-label="Products" className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-x">
        {products.length ? (
          <ProductCarousel products={products} header={heading} />
        ) : (
          <>
            {heading}
            <ScrollReveal variant="scale" className="mt-12">
              <div className="glass-tint relative grid items-center gap-10 overflow-hidden rounded-[var(--radius-5xl)] p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
                <div className="lg:col-span-7">
                  <p className="t-eyebrow">In development</p>
                  <h3 className="t-h3 mt-3 max-w-lg">Our product portfolio is being prepared for launch.</h3>
                  <p className="mt-4 max-w-lg leading-relaxed text-muted">
                    We are packaging what we have learned from building AI software, workflow automation and enterprise platforms into products. In the meantime, our team builds tailored solutions around your workflows.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button to="/contact?service=Software+Discovery+and+Planning" icon={<ArrowRight className="h-4 w-4" />}>
                      Discuss a custom solution
                    </Button>
                    <Button to="/products" variant="secondary">
                      View solutions
                    </Button>
                  </div>
                </div>
                <div className="relative mx-auto w-full max-w-xs lg:col-span-5">
                  <img src={appsImg} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-[1.75rem] object-cover" />
                </div>
              </div>
            </ScrollReveal>
          </>
        )}
      </div>
    </section>
  )
}
