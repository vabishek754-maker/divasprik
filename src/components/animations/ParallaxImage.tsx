import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../lib/animations'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

interface Props {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  /** Parallax travel in % of the image height. */
  depth?: number
  /** Reveal the image with an upward clip-path wipe when it enters the viewport. */
  reveal?: boolean
  loading?: 'lazy' | 'eager'
}

/**
 * Cinematic image: a clip-path wipe on entry, then a scrubbed parallax drift
 * with a slow settle from a slight zoom. The frame keeps its size, only the
 * picture moves inside it.
 */
export function ParallaxImage({ src, alt, className = '', imgClassName = '', depth = 12, reveal = true, loading = 'lazy' }: Props) {
  const frame = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)

  useLayoutEffect(() => {
    if (!frame.current || !img.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img.current,
        { yPercent: -depth / 2, scale: 1.18 },
        {
          yPercent: depth / 2,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
      if (reveal && frame.current) {
        // Keep the frame's rounded corners while the clip-path is applied.
        const r = getComputedStyle(frame.current).borderTopLeftRadius || '0px'
        gsap.fromTo(
          frame.current,
          { clipPath: `inset(100% 0% 0% 0% round ${r})` },
          {
            clipPath: `inset(0% 0% 0% 0% round ${r})`,
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: frame.current, start: 'top 88%', once: true },
          },
        )
      }
    })
    return () => ctx.revert()
  }, [depth, reveal])

  return (
    <div ref={frame} className={`relative isolate overflow-hidden ${className}`}>
      <img
        ref={img}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  )
}
