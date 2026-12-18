'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { getRemaining, type Remaining } from '@/lib/webinar-schedule'

function useRemaining(): Remaining | null {
  const [remaining, setRemaining] = useState<Remaining | null>(null)
  useEffect(() => {
    const tick = () => setRemaining(getRemaining(Date.now()))
    tick()
    const id = window.setInterval(tick, 1000)
    const syncOnVisible = () => {
      if (!document.hidden) tick()
    }
    document.addEventListener('visibilitychange', syncOnVisible)
    window.addEventListener('focus', tick)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', syncOnVisible)
      window.removeEventListener('focus', tick)
    }
  }, [])
  return remaining
}

const UNITS = [
  { key: 'days', label: 'Days', short: 'D' },
  { key: 'hours', label: 'Hours', short: 'H' },
  { key: 'minutes', label: 'Mins', short: 'M' },
  { key: 'seconds', label: 'Secs', short: 'S' },
] as const

const pad = (value: number | undefined) => (value === undefined ? '--' : String(value).padStart(2, '0'))

type CountdownProps = {
  tone?: 'light' | 'dark'
  size?: 'lg' | 'md'
  label?: string
  className?: string
}

export function Countdown({ tone = 'light', size = 'lg', label = 'Next live session begins in', className }: CountdownProps) {
  const remaining = useRemaining()
  const dark = tone === 'dark'

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <p
        className={cn(
          'flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]',
          dark ? 'text-gold' : 'text-[#d0d0d0]',
        )}
      >
        <span className="relative flex size-2" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-gold" />
        </span>
        {label}
      </p>
      <div role="timer" aria-label="Time remaining until the next live session" className="grid grid-cols-4 gap-2 sm:gap-3">
        {UNITS.map(({ key, label: unitLabel }) => (
          <div
            key={key}
            className={cn(
              'flex flex-col items-center justify-center gap-1.5 rounded-xl border border-gold/30 bg-[#202020] py-3 text-paper shadow-[0_8px_24px_rgba(212,175,55,0.08)] sm:py-4',
            )}
          >
            <span
              className={cn(
                'font-heading font-bold tabular-nums leading-none tracking-tight',
                size === 'lg' ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-4xl',
                'text-gold',
              )}
            >
              {pad(remaining?.[key])}
            </span>
            <span
              className={cn(
                'text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-[11px]',
              'text-[#d0d0d0]',
              )}
            >
              {unitLabel}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

type InlineCountdownProps = {
  tone?: 'ink' | 'gold'
  className?: string
}

export function InlineCountdown({ tone = 'ink', className }: InlineCountdownProps) {
  const remaining = useRemaining()
  return (
    <span
      role="timer"
      aria-label="Time remaining until the next live session"
      className={cn('inline-flex items-center gap-1 font-heading tabular-nums', className)}
    >
      {UNITS.map(({ key, short }) => (
        <span
          key={key}
          className={cn(
            'inline-flex items-baseline gap-0.5 rounded-md px-1.5 py-1 text-sm font-bold leading-none',
            tone === 'ink' ? 'bg-ink text-gold' : 'bg-gold text-ink',
          )}
        >
          {pad(remaining?.[key])}
          <span className="text-[9px] font-semibold opacity-75">{short}</span>
        </span>
      ))}
    </span>
  )
}
