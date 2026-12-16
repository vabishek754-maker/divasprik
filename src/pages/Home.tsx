import { SEO } from '../seo/SEO'
import { routeMeta } from '../seo/routeMeta'
import { organizationLd, websiteLd, serviceListLd } from '../seo/structuredData'
import { services } from '../data/services'
import { Hero } from '../components/sections/home/Hero'
import { TrustStrip } from '../components/sections/home/TrustStrip'
import { AboutIntro } from '../components/sections/home/AboutIntro'
import { FloatingGallery } from '../components/sections/home/FloatingGallery'
import { Solutions } from '../components/sections/home/Solutions'
import { ProductShowcase } from '../components/sections/home/ProductShowcase'
import { Innovation } from '../components/sections/home/Innovation'
import { WhyDivasprik } from '../components/sections/home/WhyDivasprik'
import { InsightsPreview } from '../components/sections/home/InsightsPreview'
import { FinalCTA } from '../components/sections/shared/FinalCTA'

export default function Home() {
  const m = routeMeta.home
  return (
    <>
      <SEO title={m.title} description={m.description} path={m.path} jsonLd={[organizationLd(), websiteLd(), serviceListLd(services)]} />
      <Hero />
      <TrustStrip />
      <AboutIntro />
      <FloatingGallery />
      <Solutions />
      <ProductShowcase />
      <Innovation />
      <WhyDivasprik />
      <InsightsPreview />
      <FinalCTA />
    </>
  )
}
