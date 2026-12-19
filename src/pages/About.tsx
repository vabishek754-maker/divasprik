import { ArrowRight } from 'lucide-react'
import { SEO } from '../seo/SEO'
import { routeMeta } from '../seo/routeMeta'
import { breadcrumbLd, organizationLd } from '../seo/structuredData'
import { PageHero } from '../components/sections/shared/PageHero'
import heroImg from '../assets/images/ai-workflow-automation-laptop-hd.webp'
import { Button } from '../components/common/Button'
import { Story } from '../components/sections/about/Story'
import { MissionVision } from '../components/sections/about/MissionVision'
import { Philosophy } from '../components/sections/about/Philosophy'
import { Expertise } from '../components/sections/about/Expertise'
import { Approach } from '../components/sections/about/Approach'
import { FinalCTA } from '../components/sections/shared/FinalCTA'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
]

export default function About() {
  const m = routeMeta.about
  return (
    <>
      <SEO title={m.title} description={m.description} path={m.path} jsonLd={[organizationLd(), breadcrumbLd(crumbs)]} />
      <PageHero
        crumbs={crumbs}
        eyebrow="About Divasprik"
        title={[
          { text: 'We Don’t Just Build Technology.' },
          { text: 'We Build', className: '' },
          { text: 'Possibilities.', className: 'serif-accent text-gradient' },
        ]}
        description="Divasprik is an AI enterprise solutions company. We combine applied artificial intelligence with dependable software engineering to help businesses automate, modernise and grow."
        visual={
          <img src={heroImg} alt="" fetchPriority="high" className="h-full w-full rounded-[2rem] object-cover shadow-[var(--shadow-lift)]" />
        }
      >
        <Button to="/contact" magnetic icon={<ArrowRight className="h-4 w-4" />}>
          Work with us
        </Button>
      </PageHero>
      <Story />
      <MissionVision />
      <Philosophy />
      <Expertise />
      <Approach />
      <FinalCTA title="Let’s Create Something Extraordinary." description="Tell us where you want to go. We will help you get there with intelligent, well-engineered technology." cta="Contact Us" />
    </>
  )
}
