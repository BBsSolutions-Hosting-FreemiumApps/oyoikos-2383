import Image from 'next/image'
import { Reveal } from '@/components/reveal'

export function Testimonial() {
  return (
    <section id="reviews" className="scroll-mt-8 py-24 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal as="figure" className="flex flex-col gap-12">
          <span className="font-serif text-8xl leading-none text-accent md:text-9xl" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className="-mt-16 md:-mt-20">
            <p className="text-balance font-serif text-3xl leading-[1.15] tracking-tight md:text-5xl lg:text-6xl">
              Sinds OYOikos onze website heeft gebouwd krijgen we structureel meer aanvragen. Alles
              werkt soepel en als we iets willen aanpassen, doen we dat zelf{' '}
              <em className="italic text-primary">binnen vijf minuten.</em>
            </p>
          </blockquote>
          <figcaption className="flex items-center gap-5 border-t border-border pt-8">
            <div className="relative size-16 overflow-hidden rounded-full">
              <Image
                src="/images/mark-verduin.png"
                alt="Mark Verduin"
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-medium">Mark Verduin</p>
              <p className="text-sm text-muted-foreground">Eigenaar, Verduin Tuinaanleg</p>
            </div>
          </figcaption>
        </Reveal>
      </div>
    </section>
  )
}
