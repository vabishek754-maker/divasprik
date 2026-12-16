import { Marquee } from '../../common/Marquee'

const items = ['AI Innovation', 'Enterprise Solutions', 'Intelligent Automation', 'Digital Transformation', 'Custom Technology']

export function TrustStrip() {
  return (
    <section id="expertise-strip" aria-label="Areas of expertise" className="relative border-y border-line/80 bg-white py-7 sm:py-9">
      <Marquee
        items={items.map((t, i) => (
          <span key={t} className={`text-[clamp(1.4rem,1rem+1.6vw,2.4rem)] whitespace-nowrap ${i % 2 ? 'serif-accent text-violet' : 'font-bold tracking-[-0.03em] text-ink'}`}>
            {t}
          </span>
        ))}
      />
    </section>
  )
}
