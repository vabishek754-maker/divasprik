import { SEO } from '../seo/SEO'
import { routeMeta } from '../seo/routeMeta'
import { breadcrumbLd } from '../seo/structuredData'
import { PageHero } from '../components/sections/shared/PageHero'
import { COMPANY } from '../lib/constants'

/*
 * Plain-language baseline policies that describe how this site actually works.
 * Have them reviewed by legal counsel before launch (see README).
 */
const UPDATED = '2026-12-15'

const privacy: { h: string; p: string[] }[] = [
  {
    h: 'Who we are',
    p: [`This website is operated by ${COMPANY.name}, based in ${COMPANY.location.city}, ${COMPANY.location.country}. You can contact us at ${COMPANY.email} or ${COMPANY.phoneDisplay}.`],
  },
  {
    h: 'Information you give us',
    p: [
      'When you send an enquiry through our contact form, we collect your name, business email, company name, country, the service you are interested in, any optional details (phone number, budget range) and the message you write.',
      'We use this information only to respond to your enquiry and to discuss a potential engagement with you. We do not sell it, and we do not use it for unrelated marketing without your consent.',
    ],
  },
  {
    h: 'Information collected automatically',
    p: [
      'This website does not use advertising or analytics cookies. Your browser’s session storage records whether you have already seen the opening animation, and this is cleared when you close the tab.',
      'Our hosting provider may keep standard server logs (such as IP address, browser type and the pages you request) to operate and secure the website.',
    ],
  },
  {
    h: 'Third-party services',
    p: [
      'Enquiries are delivered to us through a form-processing service. The interactive map is provided by OpenStreetMap and loads only when you choose to open it. Social sharing links open the respective third-party websites, which have their own privacy policies.',
    ],
  },
  {
    h: 'Retention and your rights',
    p: [
      'We keep enquiry information only as long as needed to respond and to maintain a record of our business communication. You may ask us to access, correct or delete your personal information at any time by writing to us.',
    ],
  },
  { h: 'Changes', p: ['We may update this policy from time to time. The date at the top of the page shows when it was last revised.'] },
]

const terms: { h: string; p: string[] }[] = [
  { h: 'Use of this website', p: [`By using divasprik.com you agree to these terms. If you do not agree, please do not use the website.`] },
  {
    h: 'Information on this website',
    p: [
      'The content on this website is provided for general information about our services. It does not constitute a binding offer. Specific services, scope, timelines and fees are agreed separately in writing.',
    ],
  },
  {
    h: 'Intellectual property',
    p: [`Unless stated otherwise, the content, design, graphics and logo on this website belong to ${COMPANY.name}. You may not reproduce them for commercial purposes without our written permission.`],
  },
  {
    h: 'Links to other websites',
    p: ['This website may link to third-party websites. We are not responsible for their content or practices.'],
  },
  {
    h: 'Limitation of liability',
    p: ['We make reasonable efforts to keep the information on this website accurate, but we provide it “as is”. To the extent permitted by law, we are not liable for any loss arising from your use of this website.'],
  },
  { h: 'Governing law', p: ['These terms are governed by the laws of India.'] },
  { h: 'Contact', p: [`Questions about these terms can be sent to ${COMPANY.email}.`] },
]

function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const m = routeMeta[kind]
  const sections = kind === 'privacy' ? privacy : terms
  const title = kind === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: title, path: m.path },
  ]
  return (
    <>
      <SEO title={m.title} description={m.description} path={m.path} jsonLd={[breadcrumbLd(crumbs)]} />
      <PageHero crumbs={crumbs} eyebrow="Legal" title={title} layout="center" description={<span>Last updated {new Date(UPDATED).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>} />
      <section className="pb-12">
        <div className="container-x">
          <div className="glass prose-article mx-auto max-w-3xl rounded-[var(--radius-4xl)] p-7 sm:p-12">
            {sections.map((s) => (
              <div key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export const PrivacyPolicy = () => <LegalPage kind="privacy" />
export const Terms = () => <LegalPage kind="terms" />
