import { useRef, type ReactNode, type PointerEvent, type CSSProperties } from 'react'
import { useFinePointer } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface Props {
  children: ReactNode
  className?: string
  tilt?: boolean
  /** Pointer-following accent light */
  glow?: boolean
  as?: 'div' | 'article' | 'li'
  style?: CSSProperties
}

/**
 * A liquid-glass surface with an optional 3D tilt, a pointer-following
 * highlight and an animated gradient border on hover. Updates go straight to
 * CSS variables, so pointer moves cause no React re-renders.
 */
export function LiquidCard({ children, className = '', tilt = true, glow = false, as: Tag = 'div', style }: Props) {
  const ref = useRef<HTMLElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const interactive = fine && !reduced

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el || !interactive) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    if (tilt) {
      el.style.setProperty('--rx', `${(0.5 - py) * 7}deg`)
      el.style.setProperty('--ry', `${(px - 0.5) * 9}deg`)
    }
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <Tag
      ref={ref as never}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={style}
      className={`ring-liquid glass group/card relative overflow-hidden rounded-[var(--radius-4xl)]
        transition-[transform,box-shadow] duration-700 ease-[var(--ease-liquid)]
        [transform:perspective(1100px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]
        hover:shadow-[var(--shadow-lift)] ${interactive ? 'hover:-translate-y-1' : ''} ${className}`}
    >
      {glow && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgb(215 42 145 / 0.12), rgb(121 45 167 / 0.06) 35%, transparent 65%)',
          }}
        />
      )}
      {children}
    </Tag>
  )
}
