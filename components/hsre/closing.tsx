import { REGISTER_HREF } from '@/lib/site-config'
import { InlineCountdown } from './countdown'
import { BrandMark } from './primitives'

export function SiteFooter() {
  return (
    <footer className="bg-ink py-10 pb-28 text-paper lg:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-8">
        <BrandMark inverted />
        <p className="text-sm text-paper/60">
          © {new Date().getFullYear()} Hyderabad School of Real Estate · Warangal &amp; Hyderabad ·{' '}
          <a href="https://hsre.in" className="underline-offset-4 hover:text-gold hover:underline">
            hsre.in
          </a>
        </p>
      </div>
    </footer>
  )
}

export function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-ink px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgba(10,22,38,0.35)] lg:hidden">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-gold">Starts in</span>
          <InlineCountdown tone="gold" />
        </div>
        <a
          href={REGISTER_HREF}
          className="flex min-h-12 items-center justify-center rounded-full bg-gold px-4 font-heading text-base font-bold text-ink"
        >
          Register Now – ₹99
        </a>
      </div>
    </div>
  )
}
