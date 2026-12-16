import { useEffect, useRef, type RefObject } from 'react'

/**
 * Writes the scroll progress of an element (0 when it enters, 1 when it leaves)
 * into a ref, with no re-renders. 3D scenes read it in their frame loop.
 */
export function useScrollProgress(target: RefObject<HTMLElement | null>) {
  const progress = useRef(0)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = target.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (vh - r.top) / (vh + r.height)
      progress.current = Math.min(1, Math.max(0, p))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [target])
  return progress
}
