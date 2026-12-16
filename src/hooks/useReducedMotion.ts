import { useMediaQuery } from './useMediaQuery'

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
