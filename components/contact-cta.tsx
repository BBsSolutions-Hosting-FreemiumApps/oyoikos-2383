import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function ContactCta() {
  return (
    <section id="contact" className="scroll-mt-8 px-4 pb-4 md:px-6 md:pb-6">
      <div className="mx-auto max-w-7xl rounded-sm bg-secondary px-6 py-20 md:px-16 md:py-32">
        <Reveal className="flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-balance font-serif text-4xl leading-[1.02] tracking-tight md:text-7xl">
              Klaar voor een website die <em className="italic text-accent">bij uw vak past?</em>
            </h2>
            <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
              Plan een vrijblijvend gesprek en ontdek wat OYOikos voor uw hoveniersbedrijf kan
              betekenen.
            </p>
          </div>
          <a
            href="mailto:hallo@oyoikos.nl"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Plan een gesprek
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
