import { Check, ShieldCheck } from 'lucide-react'
import { Countdown } from './countdown'
import { CtaLink, Eyebrow } from './primitives'

const INCLUDES = [
  'Live interactive session with Manish Kumar Netha',
  'Beginner-friendly real estate fundamentals',
  'Live Q&A at the end of the session',
  'Joining details shared after payment',
]

export function Registration() {
  return (
    <section id="register" className="scroll-mt-28 bg-ink-soft py-20 md:py-28">
      <div className="mx-auto flex max-w-4xl flex-col gap-10 px-4 md:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <Eyebrow>Registration open</Eyebrow>
          <h2 className="text-balance font-heading text-4xl font-semibold tracking-tight text-paper md:text-5xl">
            Reserve your seat
          </h2>
          <p className="max-w-lg text-pretty leading-relaxed text-muted-foreground">
            Seats are limited for every live session. Register before the timer runs out.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gold/30 bg-surface shadow-[0_24px_70px_rgba(212,175,55,0.10)]">
          <div className="bg-ink px-6 py-8 md:px-10">
            <Countdown tone="dark" size="md" />
          </div>

          <div className="grid gap-8 px-6 py-8 md:grid-cols-2 md:px-10 md:py-10">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-muted-foreground">Masterclass seat</span>
              <span className="flex flex-wrap items-baseline gap-3">
                <span className="font-heading text-3xl font-semibold text-red-500 line-through decoration-red-500">₹1,999</span>
                <span className="font-heading text-6xl font-semibold tracking-tight text-gold">₹99</span>
                <span className="text-sm text-muted-foreground">one-time</span>
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-paper">
                  <Check className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 border-t border-border px-6 py-6 md:px-10">
            <CtaLink className="w-full">Pay ₹99 &amp; register</CtaLink>
            <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 text-gold" aria-hidden="true" />
              Secure payment via Razorpay · UPI, cards &amp; netbanking
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
