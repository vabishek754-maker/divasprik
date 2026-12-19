import { softwareSolutions } from '../../../data/home'
import { SectionHeading } from '../../common/SectionHeading'
import { LiquidCard } from '../../common/LiquidCard'
import { siteImage } from '../../../data/siteImages'
import { ScrollReveal } from '../../animations/ScrollReveal'
import { ParallaxImage } from '../../animations/ParallaxImage'

const banner = siteImage('home-software')
const images = [siteImage('home-software-apps'), siteImage('home-software-cloud')]

export function SoftwareSolutions() {
  return (
    <section id="solutions" aria-labelledby="software-title" className="relative bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionHeading id="software-title" eyebrow="Software solutions" title={softwareSolutions.title} className="lg:col-span-7" />
          <ScrollReveal variant="fade" className="lg:col-span-5">
            <p className="t-lead">{softwareSolutions.intro}</p>
          </ScrollReveal>
        </div>

        <ParallaxImage
          src={banner.src}
          alt={banner.alt}
          depth={12}
          className="mt-12 aspect-[16/9] w-full rounded-[2rem] sm:aspect-[21/9]"
        />

        <ScrollReveal stagger={0.12} variant="scale" className="mt-6 grid gap-6 md:grid-cols-2">
          {softwareSolutions.items.map((item, i) => (
            <div key={item.title} data-reveal-item>
              <LiquidCard as="article" className="flex h-full flex-col p-3 xl:flex-row xl:items-stretch">
                <ParallaxImage src={images[i].md} alt={images[i].alt} depth={8} reveal={false} className="aspect-[16/10] shrink-0 rounded-[1.6rem] xl:aspect-auto xl:min-h-[16rem] xl:w-[42%]" />
                <div className="flex flex-1 flex-col justify-center px-4 py-6 sm:px-6 xl:px-7">
                  <span className="text-sm font-bold text-magenta tabular-nums">0{i + 1}</span>
                  <h3 className="t-h3 mt-2">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
                </div>
              </LiquidCard>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  )
}
