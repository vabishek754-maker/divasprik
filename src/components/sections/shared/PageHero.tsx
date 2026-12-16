import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { LiquidBackground } from '../../common/LiquidBackground'
import { Breadcrumbs, type Crumb } from '../../common/Breadcrumbs'
import { TextReveal, type Segment } from '../../animations/TextReveal'
import { gsap } from '../../../lib/animations'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { HERO_DELAY } from '../../../lib/intro'

interface Props {
  eyebrow: string
  title: string | Segment[]
  description?: ReactNode
  crumbs: Crumb[]
  visual?: ReactNode
  children?: ReactNode
  /** 'split' = text left / visual right; 'center' = centred editorial */
  layout?: 'split' | 'center'
}

/** Shared inner-page hero with breadcrumbs, an animated headline and an optional visual. */
export function PageHero({ eyebrow, title, description, crumbs, visual, children, layout = 'split' }: Props) {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('[data-ph]', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: HERO_DELAY + 0.2 })
      gsap.from('[data-ph-visual]', { scale: 0.88, opacity: 0, duration: 1.6, ease: 'expo.out', delay: HERO_DELAY })
    }, ref)
    return () => ctx.revert()
  }, [])

  const center = layout === 'center'
  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      <LiquidBackground variant="hero" />
      <div className={`container-x relative grid items-center gap-10 ${visual && !center ? 'lg:grid-cols-12' : ''}`}>
        <div className={`${visual && !center ? 'lg:col-span-7' : ''} ${center ? 'mx-auto max-w-4xl text-center' : ''}`}>
          <div data-ph className={center ? 'flex justify-center' : ''}>
            <Breadcrumbs items={crumbs} />
          </div>
          <p data-ph className={`t-eyebrow mt-8 flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
            <span className="bg-brand h-px w-8" aria-hidden />
            {eyebrow}
          </p>
          <TextReveal as="h1" trigger="load" delay={HERO_DELAY + 0.1} text={title} className="t-h1 mt-5" />
          {description && (
            <div data-ph className={`t-lead mt-6 ${center ? 'mx-auto max-w-2xl' : 'max-w-xl'}`}>
              {description}
            </div>
          )}
          {children && (
            <div data-ph className="mt-9">
              {children}
            </div>
          )}
        </div>
        {visual && (
          <div data-ph-visual className={`relative mx-auto aspect-square w-full max-w-[min(86vw,540px)] ${center ? '' : 'lg:col-span-5'}`}>
            {visual}
          </div>
        )}
      </div>
    </section>
  )
}
