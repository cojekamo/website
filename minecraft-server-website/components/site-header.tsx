import Image from 'next/image'

const links = [
  { href: '#about', label: 'About' },
  { href: '#media', label: 'Media' },
  { href: '#join', label: 'Join' },
  { href: '#vote', label: 'Vote' },
  { href: '#discord', label: 'Discord' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#top" className="flex items-center">
          <Image src="/images/logo.png" alt="MoneySMP" width={2400} height={272} className="h-6 w-auto md:h-7" priority />
        </a>
        <nav aria-label="Main" className="flex items-center gap-1 md:gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden px-2 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#join"
            className="rounded-md bg-primary px-4 py-2 font-display text-sm uppercase tracking-wide text-primary-foreground"
          >
            Play
          </a>
        </nav>
      </div>
    </header>
  )
}
