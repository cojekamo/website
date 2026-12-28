'use client'

import useSWR from 'swr'
import { server } from '@/lib/server'

type Status = { online: boolean; players?: { online: number; max: number } }

const fetcher = (url: string) => fetch(url).then((r) => r.json() as Promise<Status>)

export function ServerStatus() {
  const { data, isLoading } = useSWR(`https://api.mcsrvstat.us/3/${server.javaIp}`, fetcher, {
    refreshInterval: 60_000,
  })

  const online = data?.online ?? false
  const text = isLoading
    ? 'Checking status…'
    : online
      ? `${data?.players?.online ?? 0} / ${data?.players?.max ?? 0} online`
      : 'Offline'

  return (
    <div className="inline-flex items-center gap-2 text-sm text-foreground/80">
      <span className="relative flex size-2">
        {online && <span className="absolute inset-0 animate-ping rounded-full bg-accent/70" aria-hidden />}
        <span
          className={`relative size-2 rounded-full ${isLoading ? 'bg-muted-foreground' : online ? 'bg-accent' : 'bg-destructive'}`}
          aria-hidden
        />
      </span>
      <span>{text}</span>
    </div>
  )
}
