import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { contactSchema, budgetOptions, type ContactFormValues } from '../../../lib/validation'
import { serviceOptions } from '../../../data/services'
import { submitContact, ContactNotConfiguredError, SpamSuspectedError } from '../../../services/contactService'
import { COMPANY } from '../../../lib/constants'
import { EASE_LIQUID } from '../../../lib/animations'

type Status = { state: 'idle' } | { state: 'success' } | { state: 'error'; message: string }

const fieldBase =
  'peer w-full rounded-2xl border bg-white/80 px-4 pt-6 pb-2.5 text-[0.98rem] text-ink outline-none transition-all duration-300 placeholder:text-transparent focus:bg-white focus:shadow-[0_0_0_4px_rgb(215_42_145_/_0.12)]'
const labelBase =
  'pointer-events-none absolute top-4 left-4 origin-left text-[0.95rem] text-muted transition-all duration-300 peer-focus:-translate-y-2.5 peer-focus:scale-[0.78] peer-focus:text-magenta peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-[0.78]'

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-1.5 flex items-center gap-1.5 pl-1 text-[0.82rem] font-medium text-[#b3165f]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

export function ContactForm() {
  const [params] = useSearchParams()
  const presetService = serviceOptions.find((s) => s === params.get('service'))
  const product = params.get('product')
  const startedAt = useRef(Date.now())
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      company: '',
      phone: '',
      country: '',
      service: presetService,
      budget: '',
      details: product ? `I'd like to request a demo of ${product}.\n\n` : '',
      website: '',
    },
  })

  const onSubmit = async (values: ContactFormValues) => {
    setStatus({ state: 'idle' })
    try {
      await submitContact(values, startedAt.current)
      setStatus({ state: 'success' })
      reset()
    } catch (err) {
      let message = `Something went wrong while sending your enquiry. Please try again, or email us at ${COMPANY.email}.`
      if (err instanceof ContactNotConfiguredError)
        message = `Our online form is temporarily unavailable. Please email us at ${COMPANY.email} or call ${COMPANY.phoneDisplay}.`
      if (err instanceof SpamSuspectedError) message = 'Your submission could not be verified. Please wait a moment and try again.'
      if (err instanceof DOMException && err.name === 'AbortError') message = `The request timed out. Please try again, or email us at ${COMPANY.email}.`
      setStatus({ state: 'error', message })
    }
  }

  const err = (name: keyof ContactFormValues) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })
  const border = (name: keyof ContactFormValues) => (errors[name] ? 'border-[#e0558f]' : 'border-line focus:border-magenta/60')

  if (status.state === 'success') {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE_LIQUID }}
        className="flex flex-col items-center py-14 text-center"
      >
        <span className="bg-brand inline-flex h-20 w-20 items-center justify-center rounded-full text-white shadow-[var(--shadow-glow)]">
          <CheckCircle2 className="h-9 w-9" aria-hidden />
        </span>
        <h3 className="t-h3 mt-7">Thank you. Your enquiry has been sent.</h3>
        <p className="mt-3 max-w-md text-muted">We'll get back to you within one business day.</p>
        <button
          type="button"
          onClick={() => {
            startedAt.current = Date.now()
            setStatus({ state: 'idle' })
          }}
          className="mt-8 font-semibold text-violet underline-offset-4 hover:underline"
        >
          Send another enquiry
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-describedby="form-note" className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      {/* Honeypot: hidden from people, often filled by bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="relative">
        <input id="fullName" type="text" autoComplete="name" placeholder="Full Name" className={`${fieldBase} ${border('fullName')}`} {...err('fullName')} {...register('fullName')} />
        <label htmlFor="fullName" className={labelBase}>
          Full Name <span aria-hidden className="text-magenta">*</span>
        </label>
        <FieldError id="fullName-error" message={errors.fullName?.message} />
      </div>

      <div className="relative">
        <input id="email" type="email" autoComplete="email" inputMode="email" placeholder="Business Email" className={`${fieldBase} ${border('email')}`} {...err('email')} {...register('email')} />
        <label htmlFor="email" className={labelBase}>
          Business Email <span aria-hidden className="text-magenta">*</span>
        </label>
        <FieldError id="email-error" message={errors.email?.message} />
      </div>

      <div className="relative">
        <input id="company" type="text" autoComplete="organization" placeholder="Company Name" className={`${fieldBase} ${border('company')}`} {...err('company')} {...register('company')} />
        <label htmlFor="company" className={labelBase}>
          Company Name <span aria-hidden className="text-magenta">*</span>
        </label>
        <FieldError id="company-error" message={errors.company?.message} />
      </div>

      <div className="relative">
        <input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Phone Number" className={`${fieldBase} ${border('phone')}`} {...err('phone')} {...register('phone')} />
        <label htmlFor="phone" className={labelBase}>
          Phone Number <span className="text-xs">(optional)</span>
        </label>
        <FieldError id="phone-error" message={errors.phone?.message} />
      </div>

      <div className="relative">
        <input id="country" type="text" autoComplete="country-name" placeholder="Country" className={`${fieldBase} ${border('country')}`} {...err('country')} {...register('country')} />
        <label htmlFor="country" className={labelBase}>
          Country <span aria-hidden className="text-magenta">*</span>
        </label>
        <FieldError id="country-error" message={errors.country?.message} />
      </div>

      <div className="relative">
        <label htmlFor="service" className="absolute top-2 left-4 text-[0.74rem] text-muted">
          Service Required <span aria-hidden className="text-magenta">*</span>
        </label>
        <select id="service" defaultValue={presetService ?? ''} className={`${fieldBase} appearance-none pr-10 ${border('service')}`} {...err('service')} {...register('service')}>
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute top-[1.35rem] right-4 h-2 w-2 rotate-45 border-r-2 border-b-2 border-violet/60" />
        <FieldError id="service-error" message={errors.service?.message} />
      </div>

      <div className="relative sm:col-span-2">
        <label htmlFor="budget" className="absolute top-2 left-4 text-[0.74rem] text-muted">
          Estimated Project Budget (optional)
        </label>
        <select id="budget" className={`${fieldBase} appearance-none pr-10 ${border('budget')}`} {...register('budget')}>
          <option value="">Prefer not to say</option>
          {budgetOptions.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute top-[1.35rem] right-4 h-2 w-2 rotate-45 border-r-2 border-b-2 border-violet/60" />
      </div>

      <div className="relative sm:col-span-2">
        <textarea id="details" rows={6} placeholder="Project Details" className={`${fieldBase} resize-y ${border('details')}`} {...err('details')} {...register('details')} />
        <label htmlFor="details" className={labelBase}>
          Project Details <span aria-hidden className="text-magenta">*</span>
        </label>
        <FieldError id="details-error" message={errors.details?.message} />
      </div>

      <AnimatePresence>
        {status.state === 'error' && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:col-span-2"
          >
            <p className="flex items-start gap-3 rounded-2xl border border-[#e0558f]/40 bg-blush px-4 py-3.5 text-sm text-[#8c1450]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {status.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-xs text-muted">
          Fields marked <span className="text-magenta">*</span> are required. We use your details only to respond to your enquiry. See our{' '}
          <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-magenta">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="group bg-brand relative inline-flex h-14 shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-full px-8 font-semibold text-white shadow-[var(--shadow-glow)] transition-all disabled:cursor-wait disabled:opacity-80"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send Your Enquiry
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
