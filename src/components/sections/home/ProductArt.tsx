import type { ProductIcon } from '../../../data/home'

/**
 * Brand illustrations for products that do not have a logo yet.
 * Flat vector art in the site palette (solid colours, no gradients).
 */
const C = {
  magenta: '#d72a91',
  orchid: '#a62ead',
  purple: '#792da7',
  violet: '#4b216d',
  lilac: '#f1e7fa',
  blush: '#fcebf5',
  white: '#ffffff',
}

function Temple() {
  // Gopuram: stacked tiers narrowing upwards, kalasam on top, doorway at the base
  const tiers = [
    { y: 92, w: 112, h: 16, fill: C.violet },
    { y: 76, w: 96, h: 16, fill: C.purple },
    { y: 61, w: 80, h: 15, fill: C.orchid },
    { y: 47, w: 64, h: 14, fill: C.magenta },
    { y: 34, w: 48, h: 13, fill: C.purple },
  ]
  return (
    <svg viewBox="0 0 160 130" className="h-full w-full" aria-hidden>
      <ellipse cx="80" cy="121" rx="62" ry="5" fill={C.lilac} />
      <rect x="18" y="108" width="124" height="9" rx="2" fill={C.violet} />
      {tiers.map((t) => (
        <g key={t.y}>
          <path d={`M${80 - t.w / 2} ${t.y + t.h} L${80 - t.w / 2 + 5} ${t.y} H${80 + t.w / 2 - 5} L${80 + t.w / 2} ${t.y + t.h} Z`} fill={t.fill} />
          {Array.from({ length: Math.max(2, Math.round(t.w / 22)) }).map((_, i, a) => {
            const step = (t.w - 20) / (a.length - 1)
            return <rect key={i} x={80 - t.w / 2 + 10 + i * step - 2.5} y={t.y + t.h / 2 - 3} width="5" height="6" rx="1.5" fill={C.white} opacity="0.85" />
          })}
        </g>
      ))}
      {/* barrel-vault crown */}
      <path d="M58 34 Q80 14 102 34 Z" fill={C.violet} />
      <rect x="63" y="30" width="34" height="4" rx="2" fill={C.magenta} />
      {/* kalasam finials */}
      {[68, 80, 92].map((x) => (
        <g key={x}>
          <circle cx={x} cy={x === 80 ? 16 : 22} r="3.2" fill={C.magenta} />
          <rect x={x - 0.9} y={x === 80 ? 8 : 15} width="1.8" height="5" rx="0.9" fill={C.magenta} />
        </g>
      ))}
      {/* doorway */}
      <path d="M71 108 V99 Q80 89 89 99 V108 Z" fill={C.white} />
    </svg>
  )
}

function MetaAgent() {
  return (
    <svg viewBox="0 0 160 130" className="h-full w-full" aria-hidden>
      <ellipse cx="80" cy="121" rx="58" ry="5" fill={C.lilac} />
      {/* connections */}
      <g stroke={C.purple} strokeWidth="2" strokeLinecap="round" strokeDasharray="2 5">
        <path d="M44 40 L62 52" />
        <path d="M128 34 L106 48" />
        <path d="M132 92 L112 82" />
      </g>
      {/* orbiting nodes */}
      <circle cx="38" cy="36" r="9" fill={C.violet} />
      <circle cx="38" cy="36" r="3.5" fill={C.white} />
      <circle cx="132" cy="30" r="7" fill={C.orchid} />
      <circle cx="137" cy="95" r="8" fill={C.purple} />
      <circle cx="137" cy="95" r="3" fill={C.white} />
      {/* main chat bubble */}
      <path d="M52 44 h56 a14 14 0 0 1 14 14 v26 a14 14 0 0 1 -14 14 h-30 l-15 13 v-13 h-11 a14 14 0 0 1 -14 -14 v-26 a14 14 0 0 1 14 -14 z" fill={C.magenta} />
      {/* AI spark */}
      <path d="M80 54 Q82.5 68 94 71 Q82.5 74 80 88 Q77.5 74 66 71 Q77.5 68 80 54 Z" fill={C.white} />
      <path d="M99 54 Q100 59 104 60 Q100 61 99 66 Q98 61 94 60 Q98 59 99 54 Z" fill={C.white} opacity="0.85" />
    </svg>
  )
}

function GpsAttendance() {
  return (
    <svg viewBox="0 0 160 130" className="h-full w-full" aria-hidden>
      <ellipse cx="72" cy="121" rx="52" ry="5" fill={C.lilac} />
      {/* route to the pin */}
      <path d="M98 70 C118 70 112 46 124 40" fill="none" stroke={C.purple} strokeWidth="2" strokeLinecap="round" strokeDasharray="2 5" />
      {/* phone */}
      <rect x="44" y="18" width="56" height="98" rx="12" fill={C.violet} />
      <rect x="49" y="26" width="46" height="82" rx="7" fill={C.white} />
      <rect x="64" y="21" width="16" height="2.4" rx="1.2" fill={C.purple} />
      {/* attendance check */}
      <circle cx="72" cy="56" r="15" fill={C.magenta} />
      <path d="M65 56.5 L70 61.5 L79.5 51" fill="none" stroke={C.white} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="57" y="80" width="30" height="4" rx="2" fill={C.lilac} />
      <rect x="61" y="89" width="22" height="4" rx="2" fill={C.blush} />
      {/* location pin */}
      <path d="M124 14 a16 16 0 0 1 16 16 c0 12 -16 28 -16 28 s-16 -16 -16 -28 a16 16 0 0 1 16 -16 z" fill={C.magenta} />
      <circle cx="124" cy="30" r="6" fill={C.white} />
      <ellipse cx="124" cy="60" rx="8" ry="2.2" fill={C.lilac} />
    </svg>
  )
}

const art: Partial<Record<ProductIcon, () => React.JSX.Element>> = {
  temple: Temple,
  meta: MetaAgent,
  gps: GpsAttendance,
}

export function hasProductArt(icon: ProductIcon) {
  return icon in art
}

export function ProductArt({ icon }: { icon: ProductIcon }) {
  const Art = art[icon]
  return Art ? <Art /> : null
}
