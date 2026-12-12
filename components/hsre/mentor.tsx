import Image from 'next/image'
import { CtaLink, Eyebrow } from './primitives'

const HIGHLIGHTS = [
  { title: '20+ years in real estate', body: 'Hands-on experience across land, residential projects, sales and investment advisory.' },
  { title: '80+ classroom sessions', body: 'Taught in person in Warangal and Hyderabad to students, agents and investors.' },
  { title: 'Mentor to new professionals', body: 'Has guided first-time buyers, aspiring agents and channel partners into the industry.' },
  { title: 'Practical, ground-level insight', body: 'Real deals, real markets and real mistakes to avoid – not textbook theory.' },
]

export function Mentor() {
  return (
    <section id="mentor" className="scroll-mt-28 bg-ink py-20 text-paper md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/manish-kumar.jpeg"
              alt="Portrait of Manish Kumar"
              width={853}
              height={1280}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] h-auto w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-7 lg:justify-center">
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-gold">Meet your mentor</Eyebrow>
            <h2 className="font-heading text-5xl font-semibold tracking-tight md:text-6xl">Manish Kumar</h2>
            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-paper/75">
              Lead Mentor at Hyderabad School of Real Estate. With more than 20 years in the industry, Manish has
              conducted 80+ live sessions across Warangal and Hyderabad – turning complex markets, documents and deals
              into clear, practical lessons anyone can follow.
            </p>
          </div>

          <ul className="grid gap-x-8 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item.title} className="flex flex-col gap-2 border-t border-paper/15 py-6">
                <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-paper/65">{item.body}</p>
              </li>
            ))}
          </ul>

          <CtaLink tone="gold" className="w-full sm:w-fit">
            Learn with Manish – ₹99
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
