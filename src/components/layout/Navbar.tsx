import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X, Mail, Phone } from 'lucide-react'
import { mainNav } from '../../data/navigation'
import { Logo } from '../common/Logo'
import { MagneticButton } from '../animations/MagneticButton'
import { COMPANY } from '../../lib/constants'
import { getLenis, EASE_LIQUID } from '../../lib/animations'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const lastY = useRef(0)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      // Hide on fast downward scroll, reveal on upward scroll
      setHidden(y > 320 && y > lastY.current + 4)
      if (y < lastY.current - 4 || y < 320) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the menu when the route changes.
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const l = getLenis()
    if (open) {
      l?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      l?.start()
      document.body.style.overflow = ''
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to))

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-liquid)] ${hidden && !open ? '-translate-y-[120%]' : 'translate-y-0'}`}
      >
        <div className={`container-x transition-[padding] duration-500 ${scrolled ? 'pt-3' : 'pt-4 sm:pt-6'}`}>
          <nav
            aria-label="Primary"
            className={`flex items-center justify-between gap-4 rounded-full py-2 pr-2 pl-4 transition-all duration-500 ease-[var(--ease-liquid)] sm:pl-5
              ${scrolled || open ? 'glass shadow-[var(--shadow-soft)]' : 'border border-line bg-white shadow-[var(--shadow-soft)]'}`}
          >
            <Logo withTagline={false} className="shrink-0" />

            <ul className="hidden items-center gap-1 lg:flex">
              {mainNav.map((item) => {
                const active = isActive(item.to)
                return (
                  <li key={item.to} className="relative">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={`group relative block rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors ${active ? 'text-violet' : 'text-ink/75 hover:text-ink'}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 -z-10 rounded-full bg-soft"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute inset-x-4 bottom-1 h-[2px] origin-left rounded-full bg-brand transition-transform duration-500 ease-[var(--ease-liquid)] ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                      />
                    </NavLink>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-2">
              <span className="hidden sm:block">
              <MagneticButton>
                <Link
                  to="/contact"
                  className="group bg-brand inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-violet"
                >
                  Let&rsquo;s Talk
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                </Link>
              </MagneticButton>
              </span>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-violet shadow-[var(--shadow-soft)] lg:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.7, ease: EASE_LIQUID }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-milk px-6 pt-28 pb-10 lg:hidden"
          >
            <ul className="relative flex flex-col gap-1">
              {mainNav.map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE_LIQUID }}
                >
                  <Link
                    to={item.to}
                    className={`flex items-baseline gap-4 border-b border-line py-4 font-display text-[2.1rem] font-semibold tracking-[-0.04em] ${isActive(item.to) ? 'text-gradient' : 'text-ink'}`}
                  >
                    <span className="text-xs font-semibold tracking-[0.2em] text-muted">0{i + 1}</span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="relative mt-auto flex flex-col gap-3 pt-10 text-sm"
            >
              <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-3 text-ink">
                <Mail className="h-4 w-4 text-magenta" aria-hidden /> {COMPANY.email}
              </a>
              <a href={COMPANY.phoneHref} className="inline-flex items-center gap-3 text-ink">
                <Phone className="h-4 w-4 text-magenta" aria-hidden /> {COMPANY.phoneDisplay}
              </a>
              <Link to="/contact" className="bg-brand mt-4 inline-flex h-14 items-center justify-center rounded-full font-semibold text-white">
                Let&rsquo;s Talk
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
