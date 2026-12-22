import { REGISTER_HREF } from '@/lib/site-config'
import { InlineCountdown } from './countdown'
import { BrandMark } from './primitives'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9c0-.7.3-1 1-1Z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M5.4 7.8A2.4 2.4 0 1 0 5.4 3a2.4 2.4 0 0 0 0 4.8ZM3.3 9.4h4.2V21H3.3V9.4Zm6.8 0h4v1.6h.1c.6-1.1 2-2.2 4.1-2.2 4.3 0 5.1 2.8 5.1 6.5V21h-4.2v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4.2V9.4Z" />
    </svg>
  )
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/manishkumar_cmo/?hl=en',
    icon: InstagramIcon,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/manish.kumar.645847',
    icon: FacebookIcon,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.facebook.com/manish.kumar.645847',
    icon: LinkedinIcon,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/',
    icon: YouTubeIcon,
  },
] as const

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/20 bg-ink py-10 pb-28 text-paper lg:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-8">
        <BrandMark inverted />
        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="flex size-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-ink"
              >
                <Icon className="size-5" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="text-sm text-paper/60">
            © {new Date().getFullYear()} Hyderabad School of Real Estate · Telangana, Andhra Pradesh &amp; Dubai ·{' '}
            <a href="https://hsre.in" className="underline-offset-4 hover:text-gold hover:underline">
              hsre.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export function MobileStickyCta() {
  return (
    <>
      <div className="fixed bottom-32 right-3 z-40 flex flex-col gap-2 sm:right-4 lg:bottom-6">
        <a
          href="https://www.youtube.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          title="YouTube"
          className="flex size-11 items-center justify-center rounded-full border border-gold/40 bg-ink text-gold shadow-[0_8px_24px_rgba(212,175,55,0.18)] transition-transform hover:-translate-y-0.5"
        >
          <YouTubeIcon className="size-5" />
        </a>
        <a
          href="https://www.facebook.com/manish.kumar.645847"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          title="Facebook"
          className="flex size-11 items-center justify-center rounded-full border border-gold/40 bg-ink text-gold shadow-[0_8px_24px_rgba(212,175,55,0.18)] transition-transform hover:-translate-y-0.5"
        >
          <FacebookIcon className="size-5" />
        </a>
        <a
          href="https://www.instagram.com/manishkumar_cmo/?hl=en"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
          className="flex size-11 items-center justify-center rounded-full border border-gold/40 bg-ink text-gold shadow-[0_8px_24px_rgba(212,175,55,0.18)] transition-transform hover:-translate-y-0.5"
        >
          <InstagramIcon className="size-5" />
        </a>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/25 bg-ink/98 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgba(212,175,55,0.12)] lg:hidden">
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
    </>
  )
}
