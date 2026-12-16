import { SEO } from '../seo/SEO'
import { routeMeta } from '../seo/routeMeta'
import { organizationLd, websiteLd, serviceListLd } from '../seo/structuredData'
import { services } from '../data/services'
import { Hero } from '../components/sections/home/Hero'
import { TrustStrip } from '../components/sections/home/TrustStrip'
import { AboutIntro } from '../components/sections/home/AboutIntro'
import { AiSolutions } from '../components/sections/home/AiSolutions'
import { FloatingGallery } from '../components/sections/home/FloatingGallery'
import { SoftwareSolutions } from '../components/sections/home/SoftwareSolutions'
import { ImmersiveShowcase } from '../components/sections/home/ImmersiveShowcase'
import { DigitalProducts } from '../components/sections/home/DigitalProducts'
import { Innovation } from '../components/sections/home/Innovation'
import { WhyChoose } from '../components/sections/home/WhyChoose'

/**
 * Heading outline follows the approved SEO brief:
 * H1 hero, H2 Who we are, then H2 AI Solutions (H3 dropdowns), H2 Software Solutions,
 * H2 Our Digital Products, H2 Why Choose Divasprik?
 * The gallery, immersive showcase and technology orbit are visual sections without headings.
 */
export default function Home() {
  const m = routeMeta.home
  return (
    <>
      <SEO title={m.title} description={m.description} path={m.path} jsonLd={[organizationLd(), websiteLd(), serviceListLd(services)]} />
      <Hero />
      <TrustStrip />
      <AboutIntro />
      <AiSolutions />
      <FloatingGallery />
      <SoftwareSolutions />
      <ImmersiveShowcase />
      <DigitalProducts />
      <Innovation />
      <WhyChoose />
    </>
  )
}
