import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { REGISTER_HREF } from '@/lib/site-config'

export function BrandMark({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <span
        className={cn(
          'flex size-9 items-center justify-center rounded-md font-heading text-[11px] font-bold tracking-tight',
          inverted ? 'bg-paper text-ink' : 'bg-ink text-paper',
        )}
        aria-hidden="true"
      >
        HSRE
      </span>
      <span className="flex flex-col leading-tight">
        <span className={cn('font-heading text-sm font-semibold', inverted ? 'text-paper' : 'text-paper')}>
          Hyderabad School
        </span>
        <span className={cn('text-xs', inverted ? 'text-paper/60' : 'text-muted-foreground')}>of Real Estate</span>
      </span>
    </span>
  )
}

export function CtaLink({
  children = 'Register now – ₹99',
  className,
  tone = 'ink',
}: {
  children?: React.ReactNode
  className?: string
  tone?: 'ink' | 'gold' | 'paper'
}) {
  const external = REGISTER_HREF.startsWith('http')
  return (
    <a
      href={REGISTER_HREF}
      {...(external ? { rel: 'noopener noreferrer' } : {})}
      className={cn(
        'cta-attention group relative inline-flex min-h-13 items-center justify-center gap-2 overflow-hidden rounded-full px-7 font-heading text-base font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/40 shadow-[0_8px_24px_rgba(212,175,55,0.12)] hover:-translate-y-1',
        tone === 'ink' && 'border border-gold/25 bg-gold text-ink hover:bg-gold-soft',
        tone === 'gold' && 'bg-gold text-ink hover:bg-gold-soft',
        tone === 'paper' && 'bg-paper text-ink hover:bg-surface',
        className,
      )}
    >
      {children}
      <ArrowUpRight
        className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  )
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground', className)}>
      {children}
    </p>
  )
}
