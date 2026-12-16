import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { getProduct, products } from '../data/products'
import { SEO } from '../seo/SEO'
import { breadcrumbLd, productLd } from '../seo/structuredData'
import { PageHero } from '../components/sections/shared/PageHero'
import { CoverArt } from '../components/common/CoverArt'
import { LiquidCard } from '../components/common/LiquidCard'
import { Button } from '../components/common/Button'
import { ScrollReveal } from '../components/animations/ScrollReveal'
import { ProductCarousel } from '../components/carousel/ProductCarousel'
import { FinalCTA } from '../components/sections/shared/FinalCTA'
import NotFound from './NotFound'

export default function ProductDetails() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  if (!product) return <NotFound />

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: product.name, path: `/products/${product.slug}` },
  ]
  const others = products.filter((p) => p.slug !== product.slug)

  return (
    <>
      <SEO
        title={`${product.name} | Divasprik`}
        description={product.description}
        path={`/products/${product.slug}`}
        image={product.image}
        noindex={product.sample}
        jsonLd={[breadcrumbLd(crumbs), ...(product.sample ? [] : [productLd(product)])]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow={product.category}
        title={product.name}
        description={product.description}
        visual={
          <div className="glass h-full w-full overflow-hidden rounded-[var(--radius-5xl)] p-3">
            {product.image ? (
              <img src={product.image} alt={`${product.name} interface`} className="h-full w-full rounded-[2.2rem] object-cover" />
            ) : (
              <CoverArt seed={product.art + 10} className="h-full w-full rounded-[2.2rem]" />
            )}
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button to={`/contact?service=Others&product=${encodeURIComponent(product.name)}`} magnetic icon={<ArrowRight className="h-4 w-4" />}>
            Request a demo
          </Button>
          <Button to="/products" variant="secondary" icon={<ArrowLeft className="h-4 w-4" />}>
            All products
          </Button>
        </div>
      </PageHero>

      {product.sample && (
        <div className="container-x">
          <p role="note" className="rounded-2xl border border-magenta/30 bg-blush px-5 py-3 text-sm text-violet">
            This is sample content that previews the product page layout. It is not a real Divasprik product.
          </p>
        </div>
      )}

      <section className="py-20 sm:py-28" aria-labelledby="overview-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-5">
            <p className="t-eyebrow">Overview</p>
            <h2 id="overview-title" className="t-h2 mt-4">The business problem</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <p className="t-lead">{product.problem}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {product.capabilities.map((c, i) => (
                <li key={i} className="glass flex items-start gap-3 rounded-2xl p-4 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-magenta" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 sm:py-20" aria-labelledby="features-title">
        <div className="container-x">
          <h2 id="features-title" className="t-h2">Key features</h2>
          <ScrollReveal stagger={0.1} className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {product.features.map((f, i) => (
              <div key={i} data-reveal-item>
                <LiquidCard className="h-full p-7">
                  <span className="text-gradient text-3xl font-bold">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-muted">{f.body}</p>
                </LiquidCard>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 sm:py-20" aria-labelledby="benefits-title">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div className="bg-soft rounded-[var(--radius-5xl)] p-8 sm:p-12">
            <h2 id="benefits-title" className="t-h3">Benefits</h2>
            <ul className="mt-6 space-y-3">
              {product.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-magenta" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          {product.technical?.length ? (
            <div className="glass rounded-[var(--radius-5xl)] p-8 sm:p-12">
              <h2 className="t-h3">Technical capabilities</h2>
              <ul className="mt-6 space-y-3">
                {product.technical.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-magenta" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {product.screenshots?.length ? (
        <section className="py-12 sm:py-20" aria-labelledby="screens-title">
          <div className="container-x">
            <h2 id="screens-title" className="t-h2">Screenshots</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {product.screenshots.map((s) => (
                <img key={s.src} src={s.src} alt={s.alt} loading="lazy" className="glass rounded-[2rem] p-2" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {others.length > 0 && (
        <section className="py-16" aria-label="More products">
          <div className="container-x">
            <ProductCarousel products={others} header={<h2 className="t-h2">More products</h2>} />
            <p className="mt-6">
              <Link to="/products" className="font-semibold text-violet">
                View the full catalogue →
              </Link>
            </p>
          </div>
        </section>
      )}

      <FinalCTA title="See it in action." description="Book a walkthrough with our team and explore how it fits your workflows." cta="Request a demo" />
    </>
  )
}
