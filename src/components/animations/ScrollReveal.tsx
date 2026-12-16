import { useLayoutEffect, useRef, type ElementType, type ReactNode, type ComponentPropsWithoutRef } from 'react'
import { gsap } from '../../lib/animations'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

type Variant = 'up' | 'fade' | 'scale' | 'left' | 'right'

type Props<T extends ElementType> = {
  as?: T
  children: ReactNode
  variant?: Variant
  delay?: number
  /** Stagger the direct children marked with [data-reveal-item] instead of the element itself */
  stagger?: number
  className?: string
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>

const from: Record<Variant, gsap.TweenVars> = {
  up: { y: 48, opacity: 0 },
  fade: { opacity: 0 },
  scale: { scale: 0.94, opacity: 0, y: 24 },
  left: { x: -56, opacity: 0 },
  right: { x: 56, opacity: 0 },
}

/** Fade-in on scroll, powered by GSAP ScrollTrigger. */
export function ScrollReveal<T extends ElementType = 'div'>({ as, children, variant = 'up', delay = 0, stagger, className, ...rest }: Props<T>) {
  const Tag = (as || 'div') as ElementType
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const targets = stagger ? el.querySelectorAll<HTMLElement>('[data-reveal-item]') : [el]
    if (!targets.length) return
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        ...from[variant],
        duration: 1.1,
        delay,
        stagger: stagger || 0,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [variant, delay, stagger])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
