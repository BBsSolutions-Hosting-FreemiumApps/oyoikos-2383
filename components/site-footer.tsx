const groups = [
  {
    title: 'Diensten',
    links: [
      { href: '#website', label: 'Website ontwerp & bouw' },
      { href: '#hosting', label: 'Hosting & onderhoud' },
      { href: '#domein', label: 'Domeinregistratie' },
    ],
  },
  {
    title: 'Bedrijf',
    links: [
      { href: '#waarom', label: 'Waarom OYOikos' },
      { href: '#reviews', label: 'Reviews' },
      { href: '#contact', label: 'Contact' },
    ],
  },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 pt-20 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-serif text-4xl tracking-tight">
              OYO<span className="italic">ikos</span>
            </p>
            <p className="mt-5 max-w-sm text-pretty leading-relaxed text-background/65">
              Premium websites voor hoveniers en tuinaannemers — ontworpen om vertrouwen te wekken en
              klanten te winnen.
            </p>
          </div>
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title} className="md:col-span-3">
              <h2 className="text-xs uppercase tracking-[0.2em] text-accent">{group.title}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-background/75 transition-colors hover:text-background"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p
          className="mt-20 select-none font-serif text-[22vw] leading-[0.8] tracking-tighter text-background/10 md:text-[18vw]"
          aria-hidden="true"
        >
          OYOikos
        </p>

        <div className="flex flex-col gap-3 border-t border-background/15 py-8 text-sm text-background/55 md:flex-row md:justify-between">
          <p>{`© ${year} OYOikos. Alle rechten voorbehouden.`}</p>
          <p>
            KVK 12345678 ·{' '}
            <a href="mailto:hallo@oyoikos.nl" className="transition-colors hover:text-background">
              hallo@oyoikos.nl
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
