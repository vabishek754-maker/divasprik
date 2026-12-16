import { Link } from 'react-router-dom'
import type { ReactNode, MouseEventHandler } from 'react'
import { MagneticButton } from '../animations/MagneticButton'

type Variant = 'primary' | 'secondary' | 'ghost' | 'light'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  size?: 'md' | 'lg'
  icon?: ReactNode
  magnetic?: boolean
  className?: string
}

type Props = BaseProps &
  (
    | { to: string; href?: never; onClick?: MouseEventHandler; type?: never; disabled?: never }
    | { href: string; to?: never; onClick?: MouseEventHandler; type?: never; disabled?: never }
    | { to?: never; href?: never; onClick?: MouseEventHandler; type?: 'button' | 'submit'; disabled?: boolean }
  )

const styles: Record<Variant, string> = {
  primary:
    'bg-magenta text-white hover:bg-violet',
  secondary: 'border border-ink/15 bg-white text-ink hover:border-magenta hover:text-magenta',
  ghost: 'text-violet hover:bg-lavender',
  light: 'bg-white text-violet shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)]',
}

export function Button({ children, variant = 'primary', size = 'md', icon, magnetic = false, className = '', ...rest }: Props) {
  const cls = `group relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-[-0.01em]
    transition-all duration-500 ease-[var(--ease-liquid)] disabled:opacity-60 disabled:cursor-not-allowed
    ${size === 'lg' ? 'h-14 px-7 text-[0.98rem]' : 'h-12 px-6 text-[0.92rem]'} ${styles[variant]} ${className}`

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 inline-flex transition-transform duration-500 ease-[var(--ease-liquid)] group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </>
  )

  let el: ReactNode
  if ('to' in rest && rest.to) {
    el = (
      <Link to={rest.to} onClick={rest.onClick} className={cls}>
        {inner}
      </Link>
    )
  } else if ('href' in rest && rest.href) {
    const external = /^https?:/.test(rest.href)
    el = (
      <a href={rest.href} onClick={rest.onClick} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    )
  } else {
    const r = rest as { onClick?: MouseEventHandler; type?: 'button' | 'submit'; disabled?: boolean }
    el = (
      <button type={r.type || 'button'} onClick={r.onClick} disabled={r.disabled} className={cls}>
        {inner}
      </button>
    )
  }

  return magnetic ? <MagneticButton>{el}</MagneticButton> : el
}
