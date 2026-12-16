import { Link } from 'react-router-dom'
import mark from '../../assets/logo/divasprik-mark.png'

export function Logo({ className = '', withTagline = true, onClick }: { className?: string; withTagline?: boolean; onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Divasprik, home">
      <img
        src={mark}
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 transition-transform duration-700 ease-[var(--ease-liquid)] group-hover:rotate-[-8deg] group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span className="pl-[0.04em] font-display text-[1.02rem] font-semibold tracking-[0.24em] text-ink uppercase sm:text-[1.08rem]">Divasprik</span>
        {withTagline && <span className="mt-1.5 text-[0.56rem] font-medium uppercase tracking-[0.32em] text-muted">Intelligence Beyond</span>}
      </span>
    </Link>
  )
}
