import { Fragment, useLayoutEffect, useRef, type ElementType, type ReactNode } from 'react'
import { gsap } from '../../lib/animations'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

export interface Segment {
  text: string
  className?: string
}

interface Props {
  as?: ElementType
  /** Plain string, or segments so parts can carry their own styling (e.g. a gradient). */
  text: string | Segment[]
  className?: string
  id?: string
  /** 'scroll' = reveal when scrolled into view; 'load' = reveal immediately (hero) */
  trigger?: 'scroll' | 'load'
  delay?: number
  children?: ReactNode
}

/**
 * Masked word-by-word reveal. Words slide up from behind an overflow mask.
 * The full sentence stays in the DOM as real text, so SEO and screen readers
 * read it normally.
 */
export function TextReveal({ as: Tag = 'h2', text, className, id, trigger = 'scroll', delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null)
  const segments: Segment[] = typeof text === 'string' ? [{ text }] : text

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const words = el.querySelectorAll<HTMLElement>('[data-word]')
    const ctx = gsap.context(() => {
      gsap.from(words, {
        yPercent: 115,
        rotate: 4,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.055,
        delay,
        ...(trigger === 'scroll' ? { scrollTrigger: { trigger: el, start: 'top 88%', once: true } } : {}),
      })
    }, el)
    return () => ctx.revert()
  }, [trigger, delay])

  return (
    <Tag ref={ref} className={className} id={id}>
      {segments.map((seg, si) => {
        const words = seg.text.split(' ').filter(Boolean)
        return (
          <Fragment key={si}>
            {words.map((w, wi) => (
              <Fragment key={wi}>
                <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                  <span data-word className={`inline-block will-change-transform ${seg.className ?? ''}`}>
                    {w}
                  </span>
                </span>{' '}
              </Fragment>
            ))}
          </Fragment>
        )
      })}
    </Tag>
  )
}
