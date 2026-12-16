import { useId } from 'react'

const palettes = [
  ['#D72A91', '#A62EAD', '#FCEBF5'],
  ['#A62EAD', '#792DA7', '#F1E7FA'],
  ['#E84CA5', '#963AC1', '#FAF8FC'],
  ['#792DA7', '#4B216D', '#F5EFF9'],
  ['#D72A91', '#792DA7', '#F1E7FA'],
]

/** Deterministic PRNG, so each seed always renders the same artwork. */
function rand(seed: number) {
  let s = seed * 9301 + 49297
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

interface Props {
  seed: number
  className?: string
  label?: string
}

/**
 * Generated, brand-consistent artwork for blog and product cards when no
 * approved image exists: liquid gradient fields, orbital rings and network nodes.
 */
export function CoverArt({ seed, className = '', label }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const r = rand(seed)
  const [a, b, bg] = palettes[seed % palettes.length]
  const nodes = Array.from({ length: 7 }, () => [60 + r() * 280, 40 + r() * 170] as const)
  const cx = 120 + r() * 160
  const cy = 80 + r() * 90
  const rot = Math.round(r() * 180)

  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <linearGradient id={`ca-bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={bg} />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <radialGradient id={`ca-orb-${id}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="40%" stopColor={a} stopOpacity="0.75" />
          <stop offset="100%" stopColor={b} stopOpacity="0.95" />
        </radialGradient>
        <filter id={`ca-blur-${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <rect width="400" height="250" fill={`url(#ca-bg-${id})`} />
      <ellipse cx={400 - cx} cy={250 - cy} rx="150" ry="90" fill={a} opacity="0.28" filter={`url(#ca-blur-${id})`} />
      <ellipse cx={cx} cy={cy} rx="120" ry="100" fill={b} opacity="0.22" filter={`url(#ca-blur-${id})`} />
      <g fill="none" stroke={b} strokeOpacity="0.35" strokeWidth="1.2">
        <ellipse cx={cx} cy={cy} rx="140" ry="38" transform={`rotate(${rot} ${cx} ${cy})`} />
        <ellipse cx={cx} cy={cy} rx="96" ry="26" transform={`rotate(${rot + 60} ${cx} ${cy})`} strokeDasharray="3 6" />
      </g>
      <g stroke={a} strokeOpacity="0.3" strokeWidth="1">
        {nodes.slice(1).map((n, i) => (
          <line key={i} x1={nodes[i][0]} y1={nodes[i][1]} x2={n[0]} y2={n[1]} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 3 : 4.5} fill="#fff" stroke={a} strokeWidth="1.5" />
      ))}
      <circle cx={cx} cy={cy} r="44" fill={`url(#ca-orb-${id})`} />
      <ellipse cx={cx - 14} cy={cy - 16} rx="14" ry="8" fill="#fff" opacity="0.7" transform={`rotate(-30 ${cx - 14} ${cy - 16})`} />
    </svg>
  )
}
