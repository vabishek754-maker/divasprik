import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
gsap.defaults({ ease: 'power3.out', duration: 1 })

export { gsap, ScrollTrigger }

export const EASE_LIQUID = [0.22, 1, 0.36, 1] as const

let lenisInstance: Lenis | null = null
export const setLenis = (l: Lenis | null) => {
  lenisInstance = l
}
export const getLenis = () => lenisInstance

/** Smooth-scroll to a selector or to the top. Respects reduced motion (Lenis is not created then). */
export function scrollToTarget(target: string | number, offset = -96) {
  const l = getLenis()
  if (l) {
    l.scrollTo(target as never, { offset, duration: 1.2 })
    return
  }
  if (typeof target === 'number') window.scrollTo({ top: target })
  else document.querySelector(target)?.scrollIntoView({ block: 'start' })
}
