import type { ReactNode } from 'react'
import { TextReveal, type Segment } from '../animations/TextReveal'
import { ScrollReveal } from '../animations/ScrollReveal'

interface Props {
  eyebrow?: string
  title: string | Segment[]
  description?: ReactNode
  align?: 'left' | 'center'
  as?: 'h1' | 'h2' | 'p'
  id?: string
  className?: string
  size?: 'h1' | 'h2'
}

export function SectionHeading({ eyebrow, title, description, align = 'left', as = 'h2', id, className = '', size = 'h2' }: Props) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center items-center' : ''} flex max-w-3xl flex-col gap-5 ${className}`}>
      {eyebrow && (
        <ScrollReveal variant="fade" className={`flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-brand" aria-hidden />
          <span className="t-eyebrow">{eyebrow}</span>
        </ScrollReveal>
      )}
      <TextReveal as={as} id={id} text={title} className={size === 'h1' ? 't-h1' : 't-h2'} />
      {description && (
        <ScrollReveal variant="up" delay={0.15}>
          <div className="t-lead max-w-2xl">{description}</div>
        </ScrollReveal>
      )}
    </div>
  )
}

/** Helper for headings where one phrase gets the brand gradient. */
export const g = (text: string): Segment => ({ text, className: 'text-gradient' })
export const s = (text: string): Segment => ({ text, className: 'serif-accent text-gradient' })
export const t = (text: string): Segment => ({ text })
