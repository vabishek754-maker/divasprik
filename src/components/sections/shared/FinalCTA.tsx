import { ArrowRight } from 'lucide-react'
import { Button } from '../../common/Button'
import { TextReveal } from '../../animations/TextReveal'
import { ScrollReveal } from '../../animations/ScrollReveal'

interface Props {
  title?: string
  description?: string
  cta?: string
  to?: string
}

/** Liquid-gradient closing call to action, with translucent organic forms morphing in the background. */
export function FinalCTA({
  title = 'Ready to Transform What’s Possible?',
  description = 'Let’s build intelligent solutions that move your business forward.',
  cta = 'Start a Conversation',
  to = '/contact',
}: Props) {
  return (
    <section aria-label="Get in touch" className="relative py-12 sm:py-20">
      <div className="container-x">
        <div className="relative bg-violet overflow-hidden rounded-[var(--radius-5xl)] px-6 py-20 text-center text-white sm:px-12 sm:py-28">

          <div className="relative mx-auto max-w-3xl">
            <TextReveal as="h2" text={title} className="t-h1 text-white" />
            <ScrollReveal delay={0.15}>
              <p className="mx-auto mt-6 max-w-xl text-lg text-white/85">{description}</p>
            </ScrollReveal>
            <ScrollReveal delay={0.25} className="mt-10 flex justify-center">
              <Button to={to} variant="light" size="lg" magnetic icon={<ArrowRight className="h-4 w-4" />}>
                {cta}
              </Button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
