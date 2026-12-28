'use client'

import { useEffect, useState } from 'react'
import { server } from '@/lib/server'

const target = new Date(server.season.launchAt).getTime()

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return [
    { label: 'Hours', value: Math.floor(s / 3600) },
    { label: 'Minutes', value: Math.floor((s % 3600) / 60) },
    { label: 'Seconds', value: s % 60 },
  ]
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const remaining = now === null ? null : target - now
  const live = remaining !== null && remaining <= 0

  if (live) {
    return (
      <p className="font-display text-2xl uppercase text-accent md:text-3xl" role="status">
        Season {server.season.number} is live
      </p>
    )
  }

  const parts = split(remaining ?? 0)

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
        Launches at <span className="text-foreground">{server.season.launchTimeLabel}</span>
      </p>
      <div className="flex items-start gap-3 md:gap-5" role="timer" aria-live="off">
        {parts.map((p, i) => (
          <div key={p.label} className="flex items-start gap-3 md:gap-5">
            <div className="flex flex-col items-center gap-1">
              <span className="font-display text-5xl tabular-nums leading-none md:text-7xl">
                {remaining === null ? '--' : String(p.value).padStart(2, '0')}
              </span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">{p.label}</span>
            </div>
            {i < parts.length - 1 && (
              <span className="font-display text-4xl leading-none text-primary md:text-6xl" aria-hidden>
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
