import Image from 'next/image'
import { CtaLink, Eyebrow } from './primitives'

const HIGHLIGHTS = [
  { title: '10+ years in real estate', body: 'Hands-on experience across land, residential projects, sales and investment advisory.' },
  { title: '80+ classroom sessions', body: 'Taught in person across Telangana, Andhra Pradesh and Dubai to students, agents and investors.' },
  { title: 'Mentor to new professionals', body: 'Has guided first-time buyers, aspiring agents and channel partners into the industry.' },
  { title: 'Practical, ground-level insight', body: 'Real deals, real markets and real mistakes to avoid – not textbook theory.' },
]

const TESTIMONIALS = [
  {
    quote: 'The session made real estate documents and market analysis easy to understand.',
    name: 'Student testimonial',
  },
  {
    quote: 'Practical examples and clear guidance helped me understand how to evaluate properties.',
    name: 'Learner testimonial',
  },
  {
    quote: 'I now feel more confident asking the right questions during a site visit.',
    name: 'Program participant',
  },
]

export function Mentor() {
  return (
    <section id="mentor" className="scroll-mt-28 bg-ink py-20 text-paper md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-10 lg:justify-center">
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-gold">Meet your mentor</Eyebrow>
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
              <div className="flex flex-col gap-4">
                <h2 className="font-heading text-5xl font-semibold tracking-tight md:text-6xl">Manish Kumar Netha</h2>
                <p className="font-heading text-lg font-semibold text-gold">
                  Real Estate Strategist | Trainer | Entrepreneur
                </p>
                <p className="max-w-2xl text-pretty text-lg leading-relaxed text-paper/75">
                  Mentor at Hyderabad School of Real Estate. With 10+ years in the industry, Manish has conducted 80+ live
                  sessions across Telangana, Andhra Pradesh and Dubai – turning complex markets, documents and deals into
                  clear, practical lessons anyone can follow.
                </p>
                <p className="text-sm font-medium text-paper/60">Training across Telangana, Andhra Pradesh and Dubai</p>
                <p className="max-w-3xl text-pretty leading-relaxed text-paper/65">
                  Learn how to evaluate a property, compare locations, understand market demand, verify documents, select
                  a suitable project and build a long-term real estate business – whether you are a first-time buyer,
                  aspiring agent or property investor.
                </p>
              </div>
              <figure className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold/30 bg-surface">
                <Image
                  src="https://thomestowers.com/wp-content/uploads/2026/12/Conference-Speaker-Making-Precision-Gesture.png"
                  alt="Manish Kumar Netha delivering a live conference training"
                  fill
                  sizes="(min-width: 1024px) 22rem, 100vw"
                  className="object-cover"
                />
              </figure>
            </div>
          </div>

          <ul className="grid gap-x-8 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item.title} className="flex flex-col gap-2 border-t border-paper/15 py-6">
                <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-paper/65">{item.body}</p>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-5">
            <Eyebrow className="text-gold">Learner testimonials</Eyebrow>
            <div className="grid gap-4 md:grid-cols-3">
              {TESTIMONIALS.map((testimonial) => (
                <figure key={testimonial.name} className="flex min-h-52 flex-col justify-between rounded-2xl border border-gold/20 bg-surface p-6">
                  <blockquote className="text-pretty text-lg leading-relaxed text-paper/85">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm font-semibold text-gold">{testimonial.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <CtaLink tone="gold" className="w-full sm:w-fit">
            Learn with Manish – ₹99
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
