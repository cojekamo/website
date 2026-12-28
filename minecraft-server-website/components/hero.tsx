import Image from 'next/image'
import { CopyField } from '@/components/copy-field'
import { Countdown } from '@/components/countdown'
import { ServerStatus } from '@/components/server-status'
import { server } from '@/lib/server'

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <Image
        src="/images/banner.png"
        alt=""
        fill
        priority
        className="-z-20 scale-110 object-cover object-top blur-md"
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-10 bg-background/70" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-background to-transparent" aria-hidden />

      <div className="mx-auto flex min-h-[92svh] max-w-6xl flex-col items-center justify-center gap-10 px-4 py-20 text-center">
        <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in-95 duration-700">
          <ServerStatus />
          <h1 className="flex w-full max-w-3xl flex-col items-center gap-4">
            <span className="sr-only">MoneySMP.net Season {server.season.number}</span>
            <Image
              src="/images/logo.png"
              alt=""
              width={2400}
              height={272}
              className="h-auto w-full drop-shadow-[0_6px_0_rgba(0,0,0,0.5)]"
              priority
            />
            <span
              aria-hidden
              className="font-display text-3xl uppercase tracking-[0.25em] text-gold md:text-5xl"
            >
              Season {server.season.number}
            </span>
          </h1>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Countdown />
        </div>

        <div className="flex w-full max-w-2xl flex-col divide-y divide-foreground/10 border-y border-foreground/10 animate-in fade-in duration-1000 md:flex-row md:divide-x md:divide-y-0">
          <CopyField label="Java" value={server.javaIp} className="md:px-6" />
          <CopyField label={`Bedrock · port ${server.bedrockPort}`} value={server.bedrockIp} className="md:px-6" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#join"
            className="rounded-md bg-primary px-6 py-3 font-display text-base uppercase tracking-wide text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            How to Join
          </a>
          <a
            href={server.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-foreground/20 px-6 py-3 font-display text-base uppercase tracking-wide transition-colors hover:border-foreground/50"
          >
            Discord
          </a>
        </div>
      </div>
    </section>
  )
}
