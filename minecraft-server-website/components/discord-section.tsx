import Image from 'next/image'
import { server } from '@/lib/server'

export function DiscordSection() {
  return (
    <section id="discord" className="relative isolate scroll-mt-20 overflow-hidden">
      <Image
        src="/images/invite-background.png"
        alt=""
        fill
        className="-z-20 object-cover object-[center_35%]"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/40 to-background"
        aria-hidden
      />
      <div className="mx-auto flex min-h-[36rem] max-w-6xl flex-col items-center justify-end gap-8 px-4 pb-20 pt-48 text-center md:min-h-[44rem] md:pb-28">
        <div className="flex max-w-xl flex-col items-center gap-3">
          <h2 className="text-balance font-display text-4xl uppercase drop-shadow-lg md:text-6xl">
            Join the community
          </h2>
          <p className="text-pretty leading-relaxed text-foreground/90 drop-shadow">
            Announcements, events, giveaways, support tickets, and trading. Everything happens on our Discord.
          </p>
        </div>
        <a
          href={server.discord}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-primary px-7 py-3.5 font-display text-base uppercase tracking-wide text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          discord.gg/moneysmpnet
        </a>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground/10 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
        <Image src="/images/logo.png" alt="MoneySMP" width={2400} height={272} className="h-5 w-auto opacity-90" />
        <p className="text-center">
          {server.javaIp} · Not affiliated with Mojang or Microsoft.
        </p>
      </div>
    </footer>
  )
}
