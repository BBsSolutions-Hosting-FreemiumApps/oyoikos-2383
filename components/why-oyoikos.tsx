import Image from 'next/image'
import { Gauge, MonitorSmartphone, PenLine } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const features = [
  {
    icon: Gauge,
    title: 'Razendsnel',
    description: 'Geoptimaliseerd voor snelheid, zodat bezoekers direct zien wat u te bieden heeft.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Responsief op elk apparaat',
    description: 'Van smartphone tot desktop: uw website ziet er overal even verzorgd uit.',
  },
  {
    icon: PenLine,
    title: '100% zelf te bewerken',
    description:
      "Pas teksten, foto's en projecten aan zonder een regel code — geen ontwikkelaar nodig.",
  },
]

export function WhyOyoikos() {
  return (
    <section id="waarom" className="scroll-mt-8 bg-primary py-24 text-primary-foreground md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">Waarom OYOikos</p>
            <h2 className="mt-5 text-balance font-serif text-4xl leading-[1.02] tracking-tight md:text-6xl">
              Gebouwd om te presteren, <em className="italic">gemaakt om te groeien</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-5">
            <p className="text-pretty leading-relaxed text-primary-foreground/75 md:text-lg">
              Elke website die wij opleveren is technisch onderbouwd en visueel afgestemd op de
              groensector — zodat potentiële klanten direct vertrouwen krijgen in uw werk.
            </p>
          </Reveal>
        </div>

        <Reveal delay={100} className="relative mt-16 aspect-[4/3] overflow-hidden rounded-sm md:mt-24 md:aspect-[21/9]">
          <Image
            src="/images/laptop-mockup.png"
            alt="Laptop op een natuurstenen tuintafel met een hovenierswebsite op het scherm"
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover transition-transform duration-[2000ms] ease-out hover:scale-[1.03]"
          />
        </Reveal>

        <ul className="mt-16 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-0">
          {features.map((feature, i) => (
            <Reveal
              as="li"
              key={feature.title}
              delay={i * 140}
              className="group flex flex-col gap-4 border-t border-primary-foreground/20 pt-8 md:border-l md:border-t-0 md:px-10 md:pt-0 md:first:border-l-0 md:first:pl-0"
            >
              <feature.icon
                className="size-6 text-accent transition-transform duration-500 group-hover:-translate-y-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="font-serif text-2xl tracking-tight md:text-3xl">{feature.title}</h3>
              <p className="text-pretty leading-relaxed text-primary-foreground/70">
                {feature.description}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
