import Image from 'next/image'
import { ShieldCheck } from 'lucide-react'
import { Countdown } from './countdown'
import { CtaLink, Eyebrow } from './primitives'

const STATS = [
  { value: '10+', label: 'Years in real estate' },
  { value: '80+', label: 'Live sessions completed' },
  { value: '3+', label: 'Regions – Telangana, AP & Dubai' },
]

export function Hero() {
  return (
    <section id="top" className="bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-10 md:px-8 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:pb-24">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="flex flex-col gap-6">
            <Eyebrow>Live online masterclass · Hyderabad School of Real Estate</Eyebrow>
            <h1 className="text-balance font-heading text-5xl font-extrabold leading-[1.02] tracking-[-0.5px] text-paper sm:text-6xl xl:text-7xl">
              Learn real estate from someone who has lived it.
            </h1>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-[#d0d0d0]">
              A live, beginner-friendly masterclass with Manish Kumar Netha – 10+ years in the industry and 80+ classroom
              sessions across Telangana, Andhra Pradesh and Dubai, now open to you online.
            </p>
          </div>

          <div className="flex items-center gap-4" aria-label="Special offer: ₹1,999 crossed out, ₹99">
            <span className="font-heading text-2xl font-semibold text-red-500 line-through decoration-red-500">
              ₹1,999
            </span>
            <span className="font-heading text-5xl font-bold tracking-tight text-gold">
              ₹99
            </span>
            <span className="rounded-full border border-gold/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
              Limited offer
            </span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <CtaLink className="w-full sm:w-auto">Reserve your seat – ₹99</CtaLink>
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 text-gold" aria-hidden="true" />
              Secure payment via Razorpay
            </span>
          </div>

          <div className="border-t border-border pt-8">
            <Countdown />
          </div>
        </div>

        <figure className="relative order-first lg:order-none lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-gold/35 bg-surface shadow-[0_20px_60px_rgba(212,175,55,0.12)]">
            <Image
              src="https://thomestowers.com/wp-content/uploads/2026/12/Conference-Speaker-Making-Precision-Gesture.png"
              alt="Real estate mentor Manish Kumar Netha"
              width={1200}
              height={1500}
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] h-auto w-full object-cover object-top"
            />
          </div>
          <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-xl border border-gold/25 bg-ink/95 px-5 py-4 backdrop-blur">
            <span className="flex flex-col">
              <span className="font-heading text-base font-semibold text-paper">Manish Kumar Netha</span>
              <span className="text-sm text-[#d0d0d0]">Real Estate Strategist | Trainer | Entrepreneur</span>
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-semibold text-paper">10+ yrs</span>
          </figcaption>
        </figure>
      </div>

      <div className="border-y border-border bg-ink-soft">
        <dl className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-border px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-4 py-6 sm:flex-col sm:gap-1 sm:px-8 sm:first:pl-0">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-heading text-4xl font-semibold tracking-tight text-gold md:text-5xl">{stat.value}</dd>
              <dd className="text-sm text-[#d0d0d0]">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
