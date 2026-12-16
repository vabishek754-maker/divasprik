/**
 * Service lines. Names and scope bullets come from divasprik.com/services.
 * The `summary` lines are lightly edited versions of the site's own descriptions.
 */
export type ServiceIcon = 'code' | 'brain' | 'workflow' | 'cloud'

export interface Service {
  id: string
  title: string
  short: string
  summary: string
  icon: ServiceIcon
  includes: string[]
}

export const services: Service[] = [
  {
    id: 'ai-software-development',
    title: 'AI-Based Software Development',
    short: 'AI-Powered Applications',
    summary:
      'Predictive models, recommendation engines, NLP, computer vision and custom ML pipelines, engineered into production software.',
    icon: 'brain',
    includes: [
      'AI feasibility assessment and data readiness review',
      'Predictive models and recommendation engines',
      'NLP and conversational features',
      'Computer vision and document intelligence',
      'Model integration, evaluation and continuous improvement',
    ],
  },
  {
    id: 'ai-workflow-automation',
    title: 'AI Workflow Automation',
    short: 'Intelligent Automation',
    summary:
      'Business process automation powered by AI, from document processing to support desks, with efficiency gains measured from the first release.',
    icon: 'workflow',
    includes: [
      'Workflow audit and automation opportunity mapping',
      'Document processing and intelligent data extraction',
      'Automated data entry, reporting and notifications',
      'AI-assisted customer support and internal helpdesks',
      'Efficiency gains measured from the first release',
    ],
  },
  {
    id: 'custom-application-development',
    title: 'Custom Application Development',
    short: 'Custom Software Engineering',
    summary: 'Web, mobile and internal applications designed around your exact requirements and workflows.',
    icon: 'code',
    includes: [
      'Product discovery, requirements and technical planning',
      'Web and mobile application design and development',
      'API development and third-party integrations',
      'Legacy system modernisation',
      'QA, deployment and ongoing support',
    ],
  },
  {
    id: 'enterprise-cloud-solutions',
    title: 'Enterprise & Cloud Solutions',
    short: 'Cloud & Digital Transformation',
    summary:
      'Cloud architecture, migration and DevOps, with security and scalability designed in from day one.',
    icon: 'cloud',
    includes: [
      'Cloud architecture and infrastructure design',
      'Cloud migration and platform modernisation',
      'DevOps, CI/CD and automated release pipelines',
      'Security, access control and compliance practices',
      'Monitoring, performance tuning and scaling',
    ],
  },
]

/** The service options from the existing contact form. */
export const serviceOptions = [
  'AI-Based Software Development',
  'AI Workflow Automation',
  'Custom Application Development',
  'Enterprise and Cloud Solutions',
  'Ecommerce Development',
  'Software Discovery and Planning',
  'Others',
] as const

export const technologies = [
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    body: 'AI applied to defined business problems: prediction, intelligent search and decision support.',
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    body: 'Custom ML pipelines, recommendation engines and models that are evaluated and improved continuously.',
  },
  {
    id: 'automation',
    label: 'Intelligent Automation',
    body: 'Workflow audits, document processing and automated reporting that remove repetitive work.',
  },
  {
    id: 'software',
    label: 'Enterprise Software',
    body: 'Web, mobile and internal applications, APIs and integrations built for long-term scalability.',
  },
  {
    id: 'data',
    label: 'Data Intelligence',
    body: 'Intelligent data extraction, NLP, computer vision and document intelligence.',
  },
  {
    id: 'cloud',
    label: 'Cloud Technology',
    body: 'Cloud architecture, migration, DevOps and CI/CD, with security and monitoring built in.',
  },
] as const

export const approachSteps = [
  { title: 'Discover', body: 'Product discovery, workflow audits and AI feasibility. We start from the business problem, not the technology.' },
  { title: 'Strategize', body: 'Requirements, technical planning and data-readiness review shape a roadmap with clear outcomes.' },
  { title: 'Design', body: 'Experiences and architecture designed around your exact workflows, with security from day one.' },
  { title: 'Develop', body: 'Engineering discipline meets applied AI: tested, integrated and built to scale.' },
  { title: 'Deploy', body: 'Automated release pipelines and cloud infrastructure take AI from prototype to production.' },
  { title: 'Evolve', body: 'Monitoring, evaluation and continuous improvement long after launch.' },
]
