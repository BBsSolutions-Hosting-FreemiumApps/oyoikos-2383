import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const services = [
  {
    id: 'website',
    title: 'Website ontwerp & bouw',
    description:
      'Een op maat gemaakte website die uw projecten, werkwijze en stijl laat zien — opgebouwd rond wat uw klanten écht willen weten.',
  },
  {
    id: 'hosting',
    title: 'Hosting & onderhoud',
    description:
      'Snelle, betrouwbare hosting met beveiligingsupdates en technisch onderhoud. Wij houden de website draaiend, u houdt zich bezig met de tuin.',
  },
  {
    id: 'domein',
    title: 'Domeinregistratie',
    badge: 'Binnenkort',
    description:
      'Uw eigen domeinnaam, geregeld en gekoppeld aan uw website. Eén aanspreekpunt voor alles online.',
  },
]

export function Services() {
  return (
    <section id="diensten" className="scroll-mt-8 py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:px-10 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-10 lg:sticky lg:top-12">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.2em] text-accent">Diensten</p>
              <h2 className="mt-5 text-balance font-serif text-4xl leading-[1.02] tracking-tight md:text-6xl">
                Alles voor een professionele <em className="italic text-primary">online aanwezigheid</em>
              </h2>
            </Reveal>
            <Reveal delay={150} className="relative hidden aspect-[4/5] overflow-hidden rounded-sm lg:block">
              <Image
                src="/images/detail-steen.png"
                alt="Handen van een hovenier die natuursteen plaatst tussen nieuwe beplanting"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-[1500ms] ease-out hover:scale-105"
              />
            </Reveal>
          </div>
        </div>

        <ul className="flex flex-col border-t border-border lg:col-span-7 lg:mt-24">
          {services.map((service, i) => (
            <Reveal as="li" key={service.id} delay={i * 120} className="border-b border-border">
              <article
                id={service.id}
                className="group relative flex flex-col gap-5 py-10 transition-colors md:py-14"
              >
                <span
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-6">
                  <h3 className="flex flex-wrap items-center gap-x-4 gap-y-2 font-serif text-3xl leading-tight tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-5xl">
                    {service.title}
                    {service.badge ? (
                      <span className="rounded-full bg-accent/15 px-3 py-1 font-sans text-xs uppercase tracking-[0.16em] text-accent">
                        {service.badge}
                      </span>
                    ) : null}
                  </h3>
                  <ArrowUpRight
                    className="mt-2 size-6 shrink-0 text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-lg">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
