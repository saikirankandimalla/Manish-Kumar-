'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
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
    name: 'Chinna',
    role: 'HSRE learner',
    image: '/images/gallery/testimonial-1.jpg',
  },
  {
    quote: 'Practical examples and clear guidance helped me understand how to evaluate properties.',
    name: 'Arjun',
    role: 'Aspiring investor',
    image: '/images/gallery/testimonial-2.jpg',
  },
  {
    quote: 'I now feel more confident asking the right questions during a site visit.',
    name: 'Sai Kiran',
    role: 'Program participant',
    image: '/images/gallery/event-3.jpg',
  },
  {
    quote: 'The real examples gave me clarity about careers, approvals and choosing the right opportunities.',
    name: 'Rahul',
    role: 'Real estate professional',
    image: '/images/gallery/event-4.jpg',
  },
  {
    quote: 'Every concept was explained in a simple, practical way that I could apply immediately.',
    name: 'Venkatesh',
    role: 'First-time buyer',
    image: '/images/gallery/event-5.jpg',
  },
]

export function Mentor() {
  const testimonialRef = useRef<HTMLDivElement>(null)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const scrollToTestimonial = (index: number) => {
    const next = (index + TESTIMONIALS.length) % TESTIMONIALS.length
    const carousel = testimonialRef.current
    const card = carousel?.querySelector<HTMLElement>(`[data-testimonial-index="${next}"]`)
    if (carousel && card) {
      carousel.scrollTo({
        left: card.offsetLeft - (carousel.clientWidth - card.clientWidth) / 2,
        behavior: 'smooth',
      })
    }
    setActiveTestimonial(next)
  }

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return
    const timer = window.setInterval(() => {
      setActiveTestimonial((current) => {
        const next = (current + 1) % TESTIMONIALS.length
        const carousel = testimonialRef.current
        const card = carousel?.querySelector<HTMLElement>(`[data-testimonial-index="${next}"]`)
        if (carousel && card) {
          carousel.scrollTo({
            left: card.offsetLeft - (carousel.clientWidth - card.clientWidth) / 2,
            behavior: 'smooth',
          })
        }
        return next
      })
    }, 4200)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="mentor" className="scroll-mt-28 bg-ink py-20 text-paper md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-10 lg:justify-center">
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-gold">Meet your mentor</Eyebrow>
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
              <div className="flex flex-col gap-4">
                <h2 className="font-heading text-5xl font-bold tracking-[-0.5px] md:text-6xl">Manish Kumar Netha</h2>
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
                  src="https://thomestowers.com/wp-content/uploads/2026/12/Thoughtful-Event-Portrait-in-Navy-and-Pink.png"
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
            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col gap-3">
                <Eyebrow className="text-gold">Learner stories</Eyebrow>
                <h3 className="font-heading text-3xl font-bold md:text-4xl">What our learners say</h3>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => scrollToTestimonial(activeTestimonial - 1)} className="flex size-11 items-center justify-center rounded-full border border-gold/30 text-gold transition-all hover:bg-gold hover:text-ink" aria-label="Previous testimonial">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => scrollToTestimonial(activeTestimonial + 1)} className="flex size-11 items-center justify-center rounded-full border border-gold/30 text-gold transition-all hover:bg-gold hover:text-ink" aria-label="Next testimonial">
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
            <div
              ref={testimonialRef}
              className="-mx-4 overflow-x-auto scroll-smooth px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:-mx-8 md:px-8"
              onScroll={() => {
                const carousel = testimonialRef.current
                if (!carousel) return
                const center = carousel.scrollLeft + carousel.clientWidth / 2
                const cards = Array.from(carousel.querySelectorAll<HTMLElement>('[data-testimonial-index]'))
                let closest = 0
                let closestDistance = Number.POSITIVE_INFINITY
                cards.forEach((card, index) => {
                  const cardCenter = card.offsetLeft + card.clientWidth / 2
                  const distance = Math.abs(cardCenter - center)
                  if (distance < closestDistance) {
                    closestDistance = distance
                    closest = index
                  }
                })
                setActiveTestimonial(closest)
              }}
            >
              <div className="flex w-max gap-4 pb-2">
                {TESTIMONIALS.map((testimonial, index) => (
                  <button
                    key={testimonial.name}
                    type="button"
                    data-testimonial-index={index}
                    onClick={() => scrollToTestimonial(index)}
                    className={`group relative aspect-[4/5] w-[78vw] max-w-[21rem] shrink-0 overflow-hidden rounded-[1.25rem] border text-left transition-all duration-500 sm:aspect-[5/4] sm:w-[25rem] md:w-[28rem] ${activeTestimonial === index ? 'border-gold/70 scale-[1] shadow-[0_20px_60px_rgba(212,175,55,0.12)]' : 'border-gold/15 scale-[0.96]'}`}
                    aria-label={`Read testimonial from ${testimonial.name}`}
                  >
                    <Image src={testimonial.image} alt="" fill sizes="(min-width: 768px) 28rem, 78vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/5" />
                    <span className="absolute left-5 top-5 flex size-11 items-center justify-center rounded-full border border-gold/40 bg-ink/70 text-gold backdrop-blur-md">
                      <Quote className="size-5" fill="currentColor" />
                    </span>
                    <span className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                      <blockquote className="mb-5 text-pretty font-heading text-xl font-bold leading-snug text-paper md:text-2xl">
                        “{testimonial.quote}”
                      </blockquote>
                      <span className="flex items-center gap-3">
                        <span className="h-px w-8 bg-gold" />
                        <span className="flex flex-col">
                          <span className="font-heading text-sm font-bold text-gold">{testimonial.name}</span>
                          <span className="text-xs text-paper/70">{testimonial.role}</span>
                        </span>
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center gap-2" aria-label="Testimonial position">
              {TESTIMONIALS.map((testimonial, index) => (
                <button key={testimonial.name} type="button" onClick={() => scrollToTestimonial(index)} className={`h-1.5 rounded-full transition-all ${activeTestimonial === index ? 'w-8 bg-gold' : 'w-1.5 bg-paper/30'}`} aria-label={`Show testimonial ${index + 1}`} />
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
