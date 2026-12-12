import { REGISTER_HREF } from '@/lib/site-config'
import { InlineCountdown } from './countdown'
import { BrandMark, CtaLink } from './primitives'

const NAV = [
  { href: '#curriculum', label: 'Curriculum' },
  { href: '#mentor', label: 'Mentor' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#register', label: 'Register' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      <a
        href={REGISTER_HREF}
        className="flex items-center justify-center gap-2 bg-gold px-3 py-2 text-ink sm:gap-3"
      >
        <span className="hidden text-xs font-bold uppercase tracking-wider sm:inline">Next live session in</span>
        <span className="text-[11px] font-bold uppercase tracking-wider sm:hidden">Starts in</span>
        <InlineCountdown tone="ink" />
        <span className="hidden text-xs font-bold underline underline-offset-4 sm:inline">Register – ₹99</span>
      </a>
      <div className="border-b border-border bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:h-16 md:px-8">
          <a href="#top" aria-label="Hyderabad School of Real Estate – home">
            <BrandMark />
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <CtaLink className="hidden min-h-10 px-5 text-sm sm:inline-flex">Register – ₹99</CtaLink>
        </div>
      </div>
    </header>
  )
}
