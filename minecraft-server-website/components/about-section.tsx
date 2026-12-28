const currencies = [
  {
    name: 'Money',
    tag: 'Main currency',
    body: 'What the whole economy runs on. Grind farms, sell your loot, and trade with other players.',
  },
  {
    name: 'Coins',
    tag: 'Second currency',
    body: 'A separate currency that runs alongside money, so the main economy never gets inflated.',
  },
  {
    name: 'Bag of Money',
    tag: 'Rare currency',
    body: 'You only get it by looting vaults that spawn randomly around the map or by killing players. Spend it in the custom shop on OP gear.',
  },
]

const features: { title: string; body: string; command?: string }[] = [
  {
    title: 'Buy & sell bases',
    body: 'Built a good base or farm? List it on the market and sell it. Want one already done? Buy it from another player.',
    command: '/builds',
  },
  {
    title: 'Server-built bases',
    body: "Don't like what players are selling? Buy a base straight from the server instead.",
  },
  {
    title: 'Free mace kit',
    body: 'Everyone spawns in with a free mace kit, so you can fight from your first minute.',
  },
  {
    title: 'Balanced economy',
    body: 'Prices are tuned so grinding pays off and nobody can break the market overnight.',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-foreground/10 px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <div className="flex max-w-2xl flex-col gap-5">
          <h2 className="text-balance font-display text-4xl uppercase md:text-6xl">
            A DonutSMP-style <span className="text-primary">economy server</span>
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Survival with three currencies, randomly spawning vaults, a player-run base market, and PvP that actually
            pays off.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="font-display text-sm uppercase tracking-widest text-muted-foreground">Three currencies</h3>
          <ul className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-foreground/10">
            {currencies.map((c, idx) => (
              <li
                key={c.name}
                className={`flex flex-col gap-3 border-t-2 pt-6 md:border-t-0 md:pt-0 ${
                  idx === 2 ? 'border-primary' : 'border-foreground/10'
                } ${idx === 0 ? 'md:pr-10' : idx === 1 ? 'md:px-10' : 'md:pl-10'}`}
              >
                <span className="text-xs font-medium uppercase tracking-widest text-primary">{c.tag}</span>
                <span className="font-display text-3xl uppercase">{c.name}</span>
                <p className="leading-relaxed text-foreground/80">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="font-display text-sm uppercase tracking-widest text-muted-foreground">What else is on it</h3>
          <dl className="flex flex-col border-t border-foreground/10">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex flex-col gap-2 border-b border-foreground/10 py-6 md:flex-row md:items-baseline md:gap-10"
              >
                <dt className="flex shrink-0 flex-wrap items-center gap-3 md:w-80">
                  <span className="font-display text-xl uppercase">{f.title}</span>
                  {f.command && (
                    <code className="rounded bg-primary/15 px-2 py-0.5 font-mono text-sm text-primary">{f.command}</code>
                  )}
                </dt>
                <dd className="max-w-2xl leading-relaxed text-foreground/80">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
