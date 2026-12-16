import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MessageCircle, Phone, X } from 'lucide-react'
import { COMPANY } from '../../lib/constants'
import { EASE_LIQUID, getLenis } from '../../lib/animations'

interface Props {
  open: boolean
  onClose: () => void
  title?: string
  message?: string
}

/**
 * Quick-contact dialog: call, WhatsApp (shown only once COMPANY.whatsapp is
 * set to a confirmed number) and email. Closes on Escape or backdrop click.
 */
export function ContactPopup({ open, onClose, title = 'Let’s talk about your product', message = 'Hello Divasprik, I would like to build a custom SaaS product.' }: Props) {
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const lenis = getLenis()
    lenis?.stop()
    const prevFocus = document.activeElement as HTMLElement | null
    panel.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
      prevFocus?.focus()
    }
  }, [open, onClose])

  const wa = COMPANY.whatsapp ? `https://wa.me/${COMPANY.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}` : null
  const options = [
    { icon: Phone, label: 'Call us', detail: COMPANY.phoneDisplay, href: COMPANY.phoneHref, external: false },
    ...(wa ? [{ icon: MessageCircle, label: 'WhatsApp', detail: 'Chat with our team', href: wa, external: true }] : []),
    { icon: Mail, label: 'Email', detail: COMPANY.email, href: `mailto:${COMPANY.email}?subject=${encodeURIComponent('Custom SaaS product')}`, external: false },
  ]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#1f1030]/70 p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-popup-title"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_LIQUID }}
            className="relative w-full max-w-md rounded-[2rem] bg-white p-7 shadow-[var(--shadow-lift)] outline-none sm:p-9"
          >
            <button type="button" onClick={onClose} aria-label="Close" className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:border-magenta hover:text-magenta">
              <X className="h-4 w-4" />
            </button>
            <p className="t-eyebrow">Talk to us</p>
            <h2 id="contact-popup-title" className="mt-3 pr-10 text-2xl">{title}</h2>
            <p className="mt-2 text-muted">Choose how you would like to reach our team.</p>
            <ul className="mt-7 flex flex-col gap-3">
              {options.map((o) => {
                const Icon = o.icon
                return (
                  <li key={o.label}>
                    <a
                      href={o.href}
                      {...(o.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-magenta"
                    >
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-magenta text-white">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span>
                        <span className="block font-semibold text-ink">{o.label}</span>
                        <span className="block text-sm text-muted">{o.detail}</span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
