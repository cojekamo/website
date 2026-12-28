'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export function CopyField({
  label,
  value,
  className,
}: {
  label: string
  value: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        'group flex w-full items-center justify-between gap-4 py-3 text-left transition-colors',
        className,
      )}
      aria-label={`Copy ${label}: ${value}`}
    >
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
        <span className="truncate text-lg font-medium text-foreground transition-colors group-hover:text-primary">
          {value}
        </span>
      </span>
      <span
        className={cn(
          'flex shrink-0 items-center gap-1.5 text-sm transition-colors',
          copied ? 'text-accent' : 'text-muted-foreground group-hover:text-primary',
        )}
        aria-live="polite"
      >
        {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
        {copied ? 'Copied' : 'Copy'}
      </span>
    </button>
  )
}
