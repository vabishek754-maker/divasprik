import { content } from '../content/live'
import genAi from '../assets/images/generative-ai-small-business-hd.webp'
import genAiMd from '../assets/images/generative-ai-small-business-md.webp'
import workflow from '../assets/images/workflow-automation-integrations-hd.webp'
import workflowMd from '../assets/images/workflow-automation-integrations-md.webp'
import mobile from '../assets/images/mobile-app-development-hd.webp'
import mobileMd from '../assets/images/mobile-app-development-md.webp'
import cloud from '../assets/images/cloud-enterprise-platform-hd.webp'
import cloudMd from '../assets/images/cloud-enterprise-platform-md.webp'
import secure from '../assets/images/secure-cloud-platform-hd.webp'
import secureMd from '../assets/images/secure-cloud-platform-md.webp'
import laptop from '../assets/images/ai-workflow-automation-laptop-hd.webp'
import laptopMd from '../assets/images/ai-workflow-automation-laptop-md.webp'
import robot from '../assets/images/ai-software-engineering-hd.webp'
import robotMd from '../assets/images/ai-software-engineering-md.webp'
import hands from '../assets/images/business-software-technology-hd.webp'
import handsMd from '../assets/images/business-software-technology-md.webp'
import globe from '../assets/images/ai-connected-services-globe-hd.webp'
import globeMd from '../assets/images/ai-connected-services-globe-md.webp'
import team from '../assets/images/divasprik-team-meeting.jpg'

export interface Picture {
  src: string
  /** 1200px version, for phones and small frames */
  md: string
  alt: string
}

const pictures = {
  genAi: { src: genAi, md: genAiMd, alt: 'Business owner using an AI platform connected to a shop, analytics and automation' },
  workflow: { src: workflow, md: workflowMd, alt: 'Messages flowing through a secure automated workflow into servers and dashboards' },
  mobile: { src: mobile, md: mobileMd, alt: 'Custom mobile app on a smartphone beside a laptop with its source code' },
  cloud: { src: cloud, md: cloudMd, alt: 'Cloud platform connecting business screens, servers and teams' },
  secure: { src: secure, md: secureMd, alt: 'Secure identity and key exchange between an application and a cloud platform' },
  laptop: { src: laptop, md: laptopMd, alt: 'Person working on a laptop with AI workflow dashboards floating above the desk' },
  robot: { src: robot, md: robotMd, alt: 'Robotic hand typing on a laptop, representing AI-powered software engineering' },
  hands: { src: hands, md: handsMd, alt: 'Business professional presenting connected software, analytics and automation icons' },
  globe: { src: globe, md: globeMd, alt: 'AI globe above a tablet, connecting automation, analytics, security, cloud and document services' },
  team: { src: team, md: team, alt: 'A team in a meeting room reviewing a performance dashboard together' },
} satisfies Record<string, Picture>

const SERVICES = 'Services (Products and Portfolio pages)'

/**
 * Every content photo on the site, and the picture it uses by default. The admin
 * panel lists these and can replace any of them (saved in MySQL).
 */
export const imageSlots = {
  'home-hero-ai': { page: 'Home', label: 'Hero slide 1: Applied AI', pic: 'genAi' },
  'home-hero-automation': { page: 'Home', label: 'Hero slide 2: Intelligent Automation', pic: 'workflow' },
  'home-hero-apps': { page: 'Home', label: 'Hero slide 3: Custom Applications', pic: 'mobile' },
  'home-hero-cloud': { page: 'Home', label: 'Hero slide 4: Cloud & Enterprise', pic: 'cloud' },
  'home-about': { page: 'Home', label: 'Who we are', pic: 'team' },
  'home-ai': { page: 'Home', label: 'AI Solutions and Automation', pic: 'laptop' },
  'home-software': { page: 'Home', label: 'Software Solutions banner', pic: 'robot' },
  'home-software-apps': { page: 'Home', label: 'Custom Application Development card', pic: 'mobile' },
  'home-software-cloud': { page: 'Home', label: 'Enterprise and Cloud card', pic: 'secure' },
  'home-showcase': { page: 'Home', label: 'Full-screen scroll picture', pic: 'hands' },
  'home-why': { page: 'Home', label: 'Why Choose Divasprik', pic: 'globe' },
  'gallery-business': { page: 'Home gallery', label: 'Business Software', pic: 'hands' },
  'gallery-ai': { page: 'Home gallery', label: 'AI Software', pic: 'robot' },
  'gallery-cloud': { page: 'Home gallery', label: 'Cloud', pic: 'cloud' },
  'gallery-apps': { page: 'Home gallery', label: 'Applications', pic: 'mobile' },
  'gallery-automation': { page: 'Home gallery', label: 'Automation', pic: 'workflow' },
  'tech-ai': { page: 'Technology circle', label: 'Artificial Intelligence', pic: 'genAi' },
  'tech-ml': { page: 'Technology circle', label: 'Machine Learning', pic: 'robot' },
  'tech-automation': { page: 'Technology circle', label: 'Intelligent Automation', pic: 'workflow' },
  'tech-software': { page: 'Technology circle', label: 'Enterprise Software', pic: 'mobile' },
  'tech-data': { page: 'Technology circle', label: 'Data Intelligence', pic: 'laptop' },
  'tech-cloud': { page: 'Technology circle', label: 'Cloud Technology', pic: 'secure' },
  'about-hero': { page: 'About', label: 'Top picture', pic: 'hands' },
  'about-story': { page: 'About', label: 'Our story', pic: 'team' },
  'products-hero': { page: 'Products', label: 'Top picture', pic: 'cloud' },
  'service-ai-software-development': { page: SERVICES, label: 'AI-Based Software Development', pic: 'robot' },
  'service-ai-workflow-automation': { page: SERVICES, label: 'AI Workflow Automation', pic: 'workflow' },
  'service-custom-application-development': { page: SERVICES, label: 'Custom Application Development', pic: 'mobile' },
  'service-enterprise-cloud-solutions': { page: SERVICES, label: 'Enterprise & Cloud Solutions', pic: 'secure' },
} satisfies Record<string, { page: string; label: string; pic: keyof typeof pictures }>

export type ImageSlot = keyof typeof imageSlots

export const defaultImage = (slot: ImageSlot): Picture => pictures[imageSlots[slot].pic]

/** The picture to show in a slot: the admin's choice if there is one, else the default. */
export function siteImage(slot: ImageSlot): Picture & { srcSet?: string } {
  const own = content.images[slot]
  if (own) return { src: own.src, md: own.src, alt: own.alt }
  const d = defaultImage(slot)
  return { ...d, srcSet: d.md === d.src ? undefined : `${d.md} 1200w, ${d.src} 2560w` }
}

/** The photo of a service line, by its id in data/services.ts. */
export function serviceImage(id: string) {
  const slot = `service-${id}`
  return slot in imageSlots ? siteImage(slot as ImageSlot) : null
}
