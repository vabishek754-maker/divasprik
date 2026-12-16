import { useState } from 'react'
import { MapPin, ExternalLink } from 'lucide-react'
import { COMPANY } from '../../../lib/constants'
import { ScrollReveal } from '../../animations/ScrollReveal'

/**
 * A lightweight map. A static, brand-styled preview loads first; the
 * OpenStreetMap embed loads only on request (no API key, no heavy SDK, no
 * third-party requests until the visitor asks). Only the city is shown,
 * because no street address has been published.
 */
export function LocationMap() {
  const [load, setLoad] = useState(false)
  const { lat, lng } = COMPANY.location
  const d = 0.09
  const bbox = `${lng - d},${lat - d * 0.6},${lng + d},${lat + d * 0.6}`
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`
  const external = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=12/${lat}/${lng}`

  return (
    <section aria-labelledby="location-title" className="py-16 sm:py-24">
      <div className="container-x">
        <ScrollReveal variant="scale">
          <div className="glass relative overflow-hidden rounded-[var(--radius-5xl)] p-2.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.3rem] sm:aspect-[16/9] lg:aspect-[21/9]">
              {load ? (
                <iframe
                  title={`Map of ${COMPANY.location.city}, ${COMPANY.location.country}`}
                  src={src}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 saturate-[0.6] hue-rotate-[250deg]"
                />
              ) : (
                <div className="bg-soft absolute inset-0">
                  <svg aria-hidden viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
                    <g stroke="#A62EAD" strokeOpacity="0.12" fill="none">
                      {Array.from({ length: 14 }, (_, i) => (
                        <path key={i} d={`M-20 ${30 + i * 28} C 200 ${10 + i * 30}, 520 ${60 + i * 26}, 820 ${20 + i * 29}`} />
                      ))}
                      {Array.from({ length: 10 }, (_, i) => (
                        <path key={`v${i}`} d={`M${60 + i * 80} -20 C ${40 + i * 82} 140, ${90 + i * 78} 260, ${50 + i * 80} 420`} />
                      ))}
                    </g>
                    <circle cx="400" cy="200" r="90" fill="#D72A91" opacity="0.08" />
                    <circle cx="400" cy="200" r="46" fill="#D72A91" opacity="0.12" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-brand relative inline-flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[var(--shadow-glow)]">
                      <span className="absolute inset-0 animate-ping rounded-full bg-magenta/40" aria-hidden />
                      <MapPin className="relative h-6 w-6" aria-hidden />
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLoad(true)}
                    className="glass absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full px-5 py-2.5 text-sm font-semibold text-violet sm:right-6 sm:left-auto sm:translate-x-0"
                  >
                    Load interactive map
                  </button>
                </div>
              )}

              <div className="glass absolute top-5 left-5 max-w-[calc(100%-2.5rem)] rounded-3xl p-5 sm:top-8 sm:left-8 sm:max-w-xs sm:p-6">
                <h2 id="location-title" className="t-eyebrow">
                  Where we are
                </h2>
                <p className="mt-2 text-xl font-bold tracking-[-0.02em]">
                  {COMPANY.location.city}, {COMPANY.location.region}
                </p>
                <p className="text-muted">
                  {COMPANY.location.country} · Serving clients globally
                </p>
                <a href={external} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet hover:text-magenta">
                  Open in OpenStreetMap <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
