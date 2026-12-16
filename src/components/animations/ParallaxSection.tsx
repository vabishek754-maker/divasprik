import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap } from '../../lib/animations'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

interface Props {
  children: ReactNode
  /** Distance in % of the element's height to travel across the viewport. Negative moves up. */
  speed?: number
  className?: string
  'aria-hidden'?: boolean
}

/** Scrubbed parallax for decorative layers. */
export function ParallaxSection({ children, speed = -20, className = '', ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -speed / 2 },
        {
          yPercent: speed / 2,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
    return () => ctx.revert()
  }, [speed])
  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  )
}
