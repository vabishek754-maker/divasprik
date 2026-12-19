import divdcLogo from '../assets/images/products/divdc-digital-business-card-logo.webp'
import divwaLogo from '../assets/images/products/divwa-whatsapp-agent-logo.webp'
import templeLogo from '../assets/images/products/divkshetra-temple-management-logo.webp'
import ebookLogo from '../assets/images/products/ebook-ai-agent-logo.webp'

/**
 * Home page content (approved SEO copy). Edit wording and links here;
 * the home sections read everything from this file.
 *
 * Links marked TODO are not known yet. Until a URL is set they fall back
 * to the contact page, so no button is ever dead.
 */

export const HOME_LINKS = {
  products: '/products',
  contact: '/contact',
  services: '/products#solutions',
  /** TODO: there is no portfolio page yet. Point this at it once it exists. */
  portfolio: '/products',
}

export const hero = {
  h1Strong: 'AI Solutions Company in Coimbatore,',
  h1Light: 'Building for Businesses Worldwide',
  intro:
    'At Divasprik, we help businesses harness the power of artificial intelligence through advanced AI solutions, intelligent automation, and AI-powered software development. We work with businesses globally to develop custom AI applications, automate workflows, integrate AI agents, and build scalable business software, turning emerging technologies into practical solutions that help organizations operate smarter and grow efficiently.',
  primaryCta: { label: 'Find the Right AI Solution', to: HOME_LINKS.products },
  secondaryCta: { label: 'Talk to Our AI Experts', to: HOME_LINKS.contact },
}

export const aiSolutions = {
  title: 'AI Solutions and Automation for Modern Businesses',
  intro: 'We help businesses put AI to work through practical solutions designed around their operations, customers, and goals.',
  items: [
    {
      title: 'AI Automation Solutions',
      body: 'Automate repetitive tasks, business workflows, customer communication, and reporting with intelligent AI-powered systems that reduce manual effort, minimize operational delays, and improve efficiency.',
    },
    {
      title: 'Custom AI Agent Development',
      body: 'Build intelligent AI agents that handle specific business tasks, interact with systems, process information, and automate workflows with minimal manual intervention. Our AI agents are designed to support business operations and improve productivity.',
    },
    {
      title: 'AI Integration and Implementation',
      body: 'Integrate AI capabilities into your existing business applications and systems. From intelligent search and natural language processing to predictive capabilities, we make AI work within your existing technology ecosystem.',
    },
  ],
  cta: { label: 'Automate Your Business', to: HOME_LINKS.services },
}

export const softwareSolutions = {
  title: 'Software Solutions Powered by AI',
  intro: 'We combine software engineering with AI capabilities to develop applications that address real business challenges.',
  items: [
    {
      title: 'Custom Application Development',
      body: 'Develop tailored web applications, mobile apps, and enterprise platforms designed around your business requirements, with AI capabilities integrated where they add value.',
    },
    {
      title: 'Enterprise and Cloud Solutions',
      body: 'Build secure, scalable business systems using modern technologies and cloud infrastructure, supported by intelligent automation and streamlined workflows.',
    },
  ],
}

export type ProductIcon = 'card' | 'whatsapp' | 'book' | 'temple' | 'meta' | 'gps'

export interface ProductLink {
  label: string
  /** null = URL not confirmed yet (TODO); the button falls back to the contact page */
  href: string | null
}

export interface HomeProduct {
  name: string
  icon: ProductIcon
  /** Product logo; products without one show their icon instead */
  logo?: string
  /** Panel colour for logos drawn on their own background */
  logoBg?: string
  body: string
  links: ProductLink[]
}

export const digitalProducts = {
  title: 'Our Digital Products',
  intro:
    'Divasprik develops and maintains digital products that address practical business requirements, simplify everyday operations, and improve how individuals and organizations manage their activities.',
  liveTitle: 'AI-Powered and Business Software Products',
  live: [
    {
      name: 'DIVDC: Digital Business Card',
      icon: 'card',
      logo: divdcLogo,
      body: 'A smart digital business card platform that allows individuals and businesses to create, manage, and share their professional identities digitally. Make professional networking easier while keeping your contact information accessible and shareable.',
      links: [
        { label: 'Get Free Digital Card', href: 'https://divdc.com/signup' },
        { label: 'Know More', href: 'https://divdc.com' },
      ],
    },
    {
      name: 'DIVWA WhatsApp Agent',
      icon: 'whatsapp',
      logo: divwaLogo,
      body: 'A WhatsApp-based customer relationship management platform designed to centralize customer conversations and business communication. Manage customer interactions, organize communication, and streamline WhatsApp marketing activities through a unified platform.',
      links: [
        { label: 'Free Trial', href: null }, // TODO: registration page URL
        { label: 'Know More', href: null }, // TODO: product homepage URL
      ],
    },
    {
      name: 'E-Book AI Agent',
      icon: 'book',
      logo: ebookLogo,
      body: 'An AI-powered e-book generation platform that automates the book creation process. Generate complete, structured book content through an intelligent workflow, simplifying content development and reducing manual writing effort.',
      links: [
        { label: 'Free Trial', href: null }, // TODO: registration page URL
        { label: 'Know More', href: null }, // TODO: product homepage URL
      ],
    },
    {
      name: 'Divkshetra: Temple Management Software',
      icon: 'temple',
      logo: templeLogo,
      logoBg: '#022626',
      body: 'A comprehensive digital solution for temple administration. Manage seva bookings, devotee information, online payments, registrations, and administrative operations through an integrated platform designed to simplify temple management.',
      links: [
        { label: 'Book a Free Demo', href: 'https://divkshetra.com/contact/#demo' },
        { label: 'Know More', href: 'https://divkshetra.com/' },
      ],
    },
  ] satisfies HomeProduct[],
  devTitle: 'Products Under Development',
  dev: [
    {
      name: 'Meta AI Agent – AI Automation Platform',
      icon: 'meta',
      body: 'An AI-powered automation platform integrating Meta services with Claude AI. Designed to simplify business communication, automate workflows, and connect different business activities through intelligent automation.',
      links: [],
    },
    {
      name: 'GPS-Based Attendance Management App',
      icon: 'gps',
      body: 'A workforce management application featuring GPS-based location tracking for employee attendance. Helps businesses monitor attendance, manage workforce activities, and maintain better visibility over employee operations.',
      links: [],
    },
  ] satisfies HomeProduct[],
  cta: 'Build a Custom SaaS Product',
}

export const whyChoose = {
  title: 'Why Choose Divasprik?',
  items: [
    {
      title: 'AI-First Approach',
      body: 'We prioritize practical AI applications that solve business problems rather than adding technology for the sake of it.',
    },
    {
      title: 'End-to-End Technology Partner',
      body: 'From identifying opportunities to development, deployment, and ongoing support, we take care of the complete implementation journey.',
    },
    {
      title: 'Coimbatore Roots, Global Reach',
      body: 'We work with businesses across India and international markets, delivering solutions built for real-world business requirements.',
    },
  ],
  cta: { label: 'AI & Software Portfolio', to: HOME_LINKS.portfolio },
}
