import { ArrowUpRight } from 'lucide-react'
import { server } from '@/lib/server'

export function VoteSection() {
  return (
    <section id="vote" className="scroll-mt-20 bg-card px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-md flex-col gap-4">
          <h2 className="text-balance font-display text-4xl uppercase md:text-6xl">
            Vote <span className="text-gold">daily</span>
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Every vote helps new players find us and drops rewards in your inventory. Use your exact in-game
            username.
          </p>
        </div>

        <ul className="flex w-full flex-col border-t border-foreground/10 md:max-w-lg">
          {server.voteLinks.map((v) => (
            <li key={v.href} className="border-b border-foreground/10">
              <a
                href={v.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-primary"
              >
                <span className="text-xl font-medium">{v.name}</span>
                <ArrowUpRight
                  className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
