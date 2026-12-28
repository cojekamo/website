import Image from 'next/image'
import { ArrowUpRight, Play } from 'lucide-react'
import { server } from '@/lib/server'

type Clip = (typeof server.clips)[number]

function embedUrl(clip: Clip) {
  return clip.kind === 'video'
    ? `https://www.tiktok.com/player/v1/${clip.id}?music_info=1&description=1&rel=0`
    : `https://www.tiktok.com/embed/v2/${clip.id}`
}

const creatorSteps = [
  { title: 'Record', body: 'PvP, vault raids, base tours, big trades. Anything that happened on MoneySMP.' },
  { title: 'Post it', body: 'Put it on TikTok or YouTube with #moneysmp and tag @moneysmpnet.' },
  { title: 'Get featured', body: 'The best clips go up on this page, and active creators can apply for Media rank in Discord.' },
]

function ClipLinkCard({ clip }: { clip: Clip }) {
  return (
    <a
      href={clip.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative isolate flex size-full flex-col items-center justify-end gap-4 p-6 text-center"
    >
      <Image
        src="/images/invite-background.png"
        alt=""
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/50 to-background/10" aria-hidden />
      <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-110">
        <Play className="size-7 translate-x-0.5 fill-current" aria-hidden />
      </span>
      <span className="font-display text-2xl uppercase">Watch the clip</span>
      <span className="inline-flex items-center gap-1.5 text-sm text-foreground/85">
        Watch on TikTok
        <ArrowUpRight className="size-4" aria-hidden />
        <span className="sr-only">(opens in a new tab)</span>
      </span>
    </a>
  )
}

export function ClipsSection() {
  return (
    <section id="media" className="scroll-mt-20 border-t border-foreground/10 bg-card/40 px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-xl flex-col gap-4">
            <h2 className="text-balance font-display text-4xl uppercase md:text-6xl">
              Media <span className="text-primary">highlights</span>
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Clips the community recorded on the server. Yours could be next.
            </p>
          </div>
          <a
            href={server.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start font-medium text-foreground transition-colors hover:text-primary md:self-auto"
          >
            @moneysmpnet on TikTok
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {server.clips.map((clip) => (
            <li key={clip.id} className="flex flex-col gap-3">
              <div className="aspect-[9/16] overflow-hidden rounded-lg bg-card">
                {clip.kind === 'link' ? (
                  <ClipLinkCard clip={clip} />
                ) : (
                  <iframe
                    src={embedUrl(clip)}
                    title={`TikTok by @${clip.author}`}
                    loading="lazy"
                    allow="encrypted-media; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="size-full border-0"
                  />
                )}
              </div>
              <a
                href={clip.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                @{clip.author}
                <span className="sr-only"> on TikTok (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-8 border-t-2 border-primary pt-8 lg:flex-row lg:gap-16">
          <div className="flex shrink-0 flex-col gap-2 lg:w-64">
            <span className="font-display text-2xl uppercase">Make content here</span>
            <span className="text-sm text-muted-foreground">How to get on this page</span>
          </div>
          <ol className="grid flex-1 gap-8 sm:grid-cols-3">
            {creatorSteps.map((step) => (
              <li key={step.title} className="flex flex-col gap-2">
                <span className="font-display text-lg uppercase text-primary">{step.title}</span>
                <p className="text-sm leading-relaxed text-foreground/80">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
