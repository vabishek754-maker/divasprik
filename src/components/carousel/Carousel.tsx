import { Children, useCallback, useEffect, useRef, useState, type ReactNode, type KeyboardEvent, type PointerEvent, type MouseEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface Props {
  children: ReactNode
  label: string
  /** Tailwind width classes for each slide */
  slideClassName?: string
  className?: string
  /** Controls placement: 'top' renders arrows in the header row via `header` */
  header?: ReactNode
  showProgress?: boolean
}

/**
 * A reusable premium carousel built on native scroll-snap:
 * - touch swipe and snapping come free (and are smooth on every device)
 * - mouse drag-to-scroll with momentum release
 * - arrow buttons, ←/→ keys, an ARIA carousel pattern and an active-slide state
 * - respects reduced motion (instant scrolling)
 */
export function Carousel({ children, label, slideClassName = 'w-[85%] sm:w-[48%] lg:w-[32%]', className = '', header, showProgress = true }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [progress, setProgress] = useState(0)
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false, lastX: 0, v: 0 })
  const slides = Children.toArray(children)
  const count = slides.length

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft < max - 4)
    setProgress(max > 0 ? el.scrollLeft / max : 1)
    const items = Array.from(el.children) as HTMLElement[]
    const left = el.getBoundingClientRect().left
    let best = 0
    let bestD = Infinity
    items.forEach((it, i) => {
      const d = Math.abs(it.getBoundingClientRect().left - left)
      if (d < bestD) {
        bestD = d
        best = i
      }
    })
    setActive(best)
  }, [])

  useEffect(() => {
    update()
    const el = track.current
    if (!el) return
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [update, count])

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const go = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const items = Array.from(el.children) as HTMLElement[]
    const target = items[Math.min(count - 1, Math.max(0, active + dir))]
    if (!target) return
    el.scrollTo({ left: target.offsetLeft - items[0].offsetLeft, behavior: reduced() ? 'auto' : 'smooth' })
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(-1)
    }
  }

  // Mouse drag (touch uses native scrolling)
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !track.current) return
    drag.current = { down: true, startX: e.clientX, startScroll: track.current.scrollLeft, moved: false, lastX: e.clientX, v: 0 }
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    const el = track.current
    if (!d.down || !el) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      el.setPointerCapture(e.pointerId)
      el.style.scrollSnapType = 'none'
      el.style.cursor = 'grabbing'
    }
    if (d.moved) {
      d.v = e.clientX - d.lastX
      d.lastX = e.clientX
      el.scrollLeft = d.startScroll - dx
    }
  }
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    const el = track.current
    if (!d.down || !el) return
    d.down = false
    if (d.moved) {
      el.releasePointerCapture?.(e.pointerId)
      el.scrollBy({ left: -d.v * 8, behavior: reduced() ? 'auto' : 'smooth' })
      window.setTimeout(() => {
        el.style.scrollSnapType = ''
        el.style.cursor = ''
      }, 260)
    }
  }
  // Suppress the click that follows a drag so cards do not open by accident
  const onClickCapture = (e: MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  const controls = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => go(-1)}
        disabled={!canPrev}
        aria-label="Previous slide"
        className="glass inline-flex h-12 w-12 items-center justify-center rounded-full text-violet transition-all hover:shadow-[var(--shadow-glow)] disabled:opacity-35 disabled:shadow-none"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        disabled={!canNext}
        aria-label="Next slide"
        className="bg-brand inline-flex h-12 w-12 items-center justify-center rounded-full text-white shadow-[var(--shadow-glow)] transition-all disabled:opacity-35 disabled:shadow-none"
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  )

  return (
    <section aria-roledescription="carousel" aria-label={label} className={className}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0 flex-1">{header}</div>
        {count > 1 && controls}
      </div>

      <div
        ref={track}
        tabIndex={0}
        onKeyDown={onKey}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        aria-label={`${label}: use the arrow keys to browse`}
        className="no-scrollbar -mx-[clamp(1.25rem,4vw,3rem)] flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,3rem)] px-[clamp(1.25rem,4vw,3rem)] pt-2 pb-8 select-none sm:gap-6 md:cursor-grab"
      >
        {slides.map((child, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            data-active={i === active}
            className={`shrink-0 snap-start transition-[opacity,transform] duration-700 ease-[var(--ease-liquid)] ${slideClassName} ${i === active ? 'opacity-100' : 'opacity-[0.82] md:scale-[0.985]'}`}
          >
            {child}
          </div>
        ))}
      </div>

      {showProgress && count > 1 && (
        <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-line" aria-hidden>
          <div className="bg-brand h-full origin-left rounded-full transition-transform duration-300" style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
        </div>
      )}
    </section>
  )
}
