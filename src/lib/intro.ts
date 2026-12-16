/** Whether the first-visit logo intro plays in this page load. Computed once at startup. */
export const INTRO_KEY = 'dvsk-intro'

export const INTRO_ACTIVE: boolean = (() => {
  try {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem(INTRO_KEY)
  } catch {
    return false
  }
})()

/** Delay (in seconds) before hero entrance animations, so they start as the loader curtain lifts. */
export const HERO_DELAY = INTRO_ACTIVE ? 1.15 : 0.15
