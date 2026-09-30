import Image from 'next/image'
import { ArrowDownRight, ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-primary">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/hero-tuin.png"
          alt="Strak aangelegde moderne tuin met natuursteen en groenblijvende beplanting"
          fill
          priority
          sizes="100vw"
          className="hero-settle object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/35 to-foreground/30" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-14 pt-32 md:px-10 md:pb-20">
        <p className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-700 inline-flex w-fit items-center gap-3 rounded-full border border-primary-foreground/30 bg-foreground/20 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-primary-foreground backdrop-blur-md">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          Websites op maat voor de groensector
        </p>

        <h1 className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both delay-150 duration-1000 mt-8 max-w-5xl text-balance font-serif text-5xl leading-[0.95] tracking-tight text-primary-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          Uw vakmanschap verdient een website die het <em className="italic text-accent">waarmaakt</em>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both delay-300 duration-1000 max-w-md text-pretty text-base leading-relaxed text-primary-foreground/85 md:text-lg">
            OYOikos ontwerpt en bouwt premium websites voor hoveniers en tuinaannemers. Snel,
            professioneel, en volledig zelf te beheren — zonder technische rompslomp.
          </p>

          <div className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both delay-500 duration-1000 flex flex-col gap-3 sm:flex-row">
            <a
              href="#diensten"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3.5 text-sm font-medium text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground/10"
            >
              Bekijk de mogelijkheden
              <ArrowDownRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-primary-foreground hover:text-foreground"
            >
              Vraag een offerte aan
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
