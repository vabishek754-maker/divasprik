import { useId } from 'react'
import type { ServiceIcon } from '../../data/services'

/** Small, distinct line illustrations, one per service line, in brand strokes. */
export function ServiceIllustration({ name, className = '' }: { name: ServiceIcon; className?: string }) {
  const gid = 'si-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const stroke = `url(#${gid})`
  return (
    <svg viewBox="0 0 240 140" className={className} aria-hidden fill="none">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D72A91" />
          <stop offset="100%" stopColor="#D72A91" />
        </linearGradient>
      </defs>
      {name === 'brain' && (
        <g strokeWidth="1.6" stroke={stroke}>
          {[[40, 30], [40, 70], [40, 110], [120, 20], [120, 55], [120, 90], [120, 125], [200, 50], [200, 95]].map(([x, y], i, a) =>
            a
              .filter(([x2]) => x2 === x + 80)
              .map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} opacity="0.35" />),
          )}
          {[[40, 30], [40, 70], [40, 110], [120, 20], [120, 55], [120, 90], [120, 125], [200, 50], [200, 95]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 4 ? 9 : 6} fill="#fff" />
          ))}
        </g>
      )}
      {name === 'workflow' && (
        <g strokeWidth="1.6" stroke={stroke}>
          <rect x="14" y="50" width="54" height="40" rx="12" fill="#fff" />
          <rect x="94" y="20" width="54" height="40" rx="12" fill="#fff" />
          <rect x="94" y="80" width="54" height="40" rx="12" fill="#fff" />
          <rect x="174" y="50" width="54" height="40" rx="20" fill="#FCEBF5" />
          <path d="M68 70 C 82 70, 80 40, 94 40 M68 70 C 82 70, 80 100, 94 100 M148 40 C 162 40, 160 70, 174 70 M148 100 C 162 100, 160 70, 174 70" strokeDasharray="4 4" />
          <path d="M193 70l5 5 10-11" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}
      {name === 'code' && (
        <g strokeWidth="1.6" stroke={stroke}>
          <rect x="30" y="16" width="180" height="108" rx="16" fill="#fff" />
          <line x1="30" y1="40" x2="210" y2="40" opacity="0.4" />
          <circle cx="46" cy="28" r="3.5" />
          <circle cx="58" cy="28" r="3.5" />
          <circle cx="70" cy="28" r="3.5" />
          <path d="M92 66 l-16 16 16 16 M148 66 l16 16 -16 16 M128 60 l-16 44" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {name === 'cloud' && (
        <g strokeWidth="1.6" stroke={stroke}>
          <path d="M70 96 a26 26 0 0 1 4-51 a36 36 0 0 1 68-8 a28 28 0 0 1 30 59 z" fill="#fff" />
          {[60, 100, 140, 180].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="96" x2={x} y2="122" strokeDasharray="3 4" opacity="0.6" />
              <rect x={x - 9} y="122" width="18" height="12" rx="4" fill={i % 2 ? '#FCEBF5' : '#fff'} />
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}
