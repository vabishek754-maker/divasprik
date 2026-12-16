import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE_LIQUID, ScrollTrigger } from '../../lib/animations'

/** A soft lift-and-blur entrance between routes, with a liquid gradient sweep. */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  if (reduced) return <>{children}</>
  return (
    <>
      <motion.div
        aria-hidden
        className="bg-brand pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0, transition: { duration: 0.9, ease: EASE_LIQUID } }}
        exit={{ scaleX: 0.4, opacity: 1, transition: { duration: 0.3 } }}
      />
      <motion.div
        initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
        animate={{
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.75, ease: EASE_LIQUID },
          // A leftover filter/transform would break position:fixed pinning in ScrollTrigger.
          transitionEnd: { filter: 'none', transform: 'none' },
        }}
        exit={{ opacity: 0, y: -16, filter: 'blur(6px)', transition: { duration: 0.32, ease: 'easeIn' } }}
        onAnimationComplete={() => ScrollTrigger.refresh()}
      >
        {children}
      </motion.div>
    </>
  )
}
