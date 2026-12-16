import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import mark from '../../assets/logo/divasprik-mark.png'
import { EASE_LIQUID } from '../../lib/animations'
import { INTRO_ACTIVE, INTRO_KEY as KEY } from '../../lib/intro'

/**
 * First-visit intro: a solid deep-violet screen with the mark, a spaced
 * wordmark and a thin progress line, then one clean upward curtain.
 * Never blocks interaction for more than about 1.3 s.
 */
export function Loader() {
  const [show, setShow] = useState(INTRO_ACTIVE)

  useEffect(() => {
    if (!show) return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* private mode */
    }
    const t = window.setTimeout(() => {
      setShow(false)
      // index.html paints the page dark before JS loads, to avoid a white flash; hand back to the site colour
      window.setTimeout(() => document.documentElement.style.removeProperty('background'), 800)
    }, 1250)
    return () => window.clearTimeout(t)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          aria-hidden
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1f1030]"
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <motion.div
            className="flex flex-col items-center"
            exit={{ opacity: 0, y: -24, transition: { duration: 0.35, ease: 'easeIn' } }}
          >
            <motion.img
              src={mark}
              alt=""
              width={72}
              height={72}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: EASE_LIQUID }}
              className="h-[72px] w-[72px]"
            />
            <motion.span
              initial={{ opacity: 0, letterSpacing: '0.6em' }}
              animate={{ opacity: 1, letterSpacing: '0.42em' }}
              transition={{ delay: 0.15, duration: 0.9, ease: EASE_LIQUID }}
              className="mt-6 pl-[0.42em] text-[0.8rem] font-semibold text-white uppercase"
            >
              Divasprik
            </motion.span>
            <span className="mt-6 block h-px w-40 overflow-hidden bg-white/20">
              <motion.span
                className="block h-full bg-magenta"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
