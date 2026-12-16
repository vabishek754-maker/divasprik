import { useId } from 'react'

interface Props {
  className?: string
  animated?: boolean
  /** Draw the lotus petals behind the globe (the brand's signature silhouette) */
  petals?: boolean
}

/**
 * An original vector reinterpretation of the Divasprik mark: a networked globe
 * of meridians, parallels and connected nodes, cradled by organic petals.
 * It works as a lightweight fallback for the WebGL hero and as a decorative motif.
 */
export function NetworkMark({ className = '', animated = true, petals = true }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const nodes: [number, number][] = [
    [200, 118], [262, 160], [148, 172], [228, 236], [168, 262], [282, 250], [120, 222], [210, 300],
  ]
  const links: [number, number][] = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [2, 6], [4, 7], [5, 7], [1, 5]]
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="Divasprik network globe illustration">
      <defs>
        <linearGradient id={`nm-brand-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D72A91" />
          <stop offset="50%" stopColor="#D72A91" />
          <stop offset="100%" stopColor="#D72A91" />
        </linearGradient>
        <radialGradient id={`nm-glass-${id}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FCEBF5" />
          <stop offset="100%" stopColor="#FCEBF5" />
        </radialGradient>
        <filter id={`nm-glow-${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {petals && (
        <g opacity="0.9">
          {[-62, -31, 0, 31, 62].map((r) => (
            <path
              key={r}
              transform={`rotate(${r} 200 230)`}
              d="M200 230 C 168 180, 170 110, 200 62 C 230 110, 232 180, 200 230 Z"
              fill={`url(#nm-brand-${id})`}
              opacity={r === 0 ? 0.95 : 0.55 + (62 - Math.abs(r)) / 200}
            />
          ))}
          <path d="M70 250 C 120 330, 280 345, 350 262 C 300 300, 160 305, 70 250 Z" fill={`url(#nm-brand-${id})`} opacity="0.7" />
        </g>
      )}

      <circle cx="200" cy="210" r="112" fill={`url(#nm-glass-${id})`} />
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.95">
        <circle cx="200" cy="210" r="104" />
        <ellipse cx="200" cy="210" rx="46" ry="104" />
        <path d="M100 178 Q200 150 300 178" />
        <path d="M100 244 Q200 272 300 244" />
        <line x1="96" y1="210" x2="304" y2="210" opacity="0.6" />
      </g>

      <g stroke={`url(#nm-brand-${id})`} strokeWidth="2" opacity="0.8">
        {links.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} strokeDasharray="4 5">
            {animated && <animate attributeName="stroke-dashoffset" from="0" to="-18" dur={`${1.6 + (i % 4) * 0.4}s`} repeatCount="indefinite" />}
          </line>
        ))}
      </g>
      <g filter={`url(#nm-glow-${id})`}>
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 9 : 6.5} fill="#fff" stroke={`url(#nm-brand-${id})`} strokeWidth="3">
            {animated && <animate attributeName="r" values={`${i % 3 === 0 ? 9 : 6.5};${i % 3 === 0 ? 11 : 8};${i % 3 === 0 ? 9 : 6.5}`} dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" />}
          </circle>
        ))}
      </g>

      <g fill="none" stroke={`url(#nm-brand-${id})`} strokeWidth="1.5" opacity="0.5">
        <ellipse cx="200" cy="210" rx="170" ry="52" transform="rotate(-18 200 210)" strokeDasharray="2 8">
          {animated && <animateTransform attributeName="transform" type="rotate" from="-18 200 210" to="342 200 210" dur="60s" repeatCount="indefinite" />}
        </ellipse>
      </g>
    </svg>
  )
}
