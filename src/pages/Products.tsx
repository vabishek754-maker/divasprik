import { ArrowDown } from 'lucide-react'
import { SEO } from '../seo/SEO'
import { routeMeta } from '../seo/routeMeta'
import { breadcrumbLd, serviceListLd } from '../seo/structuredData'
import { services } from '../data/services'
import { PageHero } from '../components/sections/shared/PageHero'
import heroImg from '../assets/images/cloud-enterprise-platform-hd.webp'
import { Button } from '../components/common/Button'
import { ProductCatalogue } from '../components/sections/products/ProductCatalogue'
import { SolutionsDetail } from '../components/sections/products/SolutionsDetail'
import { FinalCTA } from '../components/sections/shared/FinalCTA'
import { scrollToTarget } from '../lib/animations'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
]

export default function Products() {
  const m = routeMeta.products
  return (
    <>
      <SEO title={m.title} description={m.description} path={m.path} jsonLd={[breadcrumbLd(crumbs), serviceListLd(services)]} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Products & solutions"
        title={[{ text: 'Intelligent Products.' }, { text: 'Real Business Impact.', className: 'text-gradient' }]}
        description="Discover technology designed to simplify operations, unlock new capabilities, and accelerate business growth."
        visual={<img src={heroImg} alt="" fetchPriority="high" className="h-full w-full rounded-[2rem] object-cover shadow-[var(--shadow-lift)]" />}
      >
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => scrollToTarget('#solutions')} icon={<ArrowDown className="h-4 w-4" />}>
            Explore solutions
          </Button>
          <Button variant="secondary" onClick={() => scrollToTarget('#catalogue')}>
            Product catalogue
          </Button>
        </div>
      </PageHero>
      <SolutionsDetail />
      <ProductCatalogue />
      <FinalCTA title="Have a challenge worth solving?" description="Tell us about your workflows and goals. We will show you what intelligent technology can do for them." cta="Talk to our team" />
    </>
  )
}
