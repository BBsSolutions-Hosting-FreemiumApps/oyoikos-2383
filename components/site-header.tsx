const links = [
  { href: '#diensten', label: 'Diensten' },
  { href: '#waarom', label: 'Waarom OYOikos' },
  { href: '#reviews', label: 'Reviews' },
]

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <a
          href="#"
          className="font-serif text-2xl tracking-tight text-primary-foreground md:text-3xl"
          aria-label="OYOikos, naar boven"
        >
          OYO<span className="italic">ikos</span>
        </a>
        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded-full border border-primary-foreground/40 px-5 py-2 text-sm text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground hover:text-foreground"
        >
          Contact
        </a>
      </div>
    </header>
  )
}
