'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Eyebrow } from './primitives'

type GalleryItem = { src?: string; alt: string; caption: string; className?: string }
const GALLERY: GalleryItem[] = [
  {
    src: '/images/gallery/event-1.jpg',
    alt: 'HSRE students and team at a live training event',
    caption: 'Live training',
    className: 'sm:col-span-2 sm:row-span-2',
  },
  {
    src: '/images/gallery/event-2.jpg',
    alt: 'Real estate training session in progress',
    caption: 'Training session',
  },
  {
    src: '/images/gallery/event-3.jpg',
    alt: 'HSRE participants during a classroom event',
    caption: 'Hyderabad batch',
  },
  {
    src: '/images/gallery/event-4.jpg',
    alt: 'Student receiving guidance during an event',
    caption: 'Learner moments',
  },
  {
    src: '/images/gallery/event-5.jpg',
    alt: 'HSRE community gathering and training',
    caption: 'Community moments',
  },
  {
    src: '/images/gallery/event-6.jpg',
    alt: 'HSRE learner interaction during a live training event',
    caption: 'Learner experience',
  },
  {
    src: '/images/gallery/event-7.jpg',
    alt: 'HSRE team and students at a certificate ceremony',
    caption: 'Certificate ceremony',
  },
]

export function Gallery() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const scrollToItem = (index: number) => {
    const next = (index + GALLERY.length) % GALLERY.length
    const carousel = carouselRef.current
    const card = carousel?.querySelector<HTMLElement>(`[data-gallery-index="${next}"]`)
    if (carousel && card) {
      carousel.scrollTo({
        left: card.offsetLeft - (carousel.clientWidth - card.clientWidth) / 2,
        behavior: 'smooth',
      })
    }
    setActive(next)
  }

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const timer = window.setInterval(() => {
      setActive((current) => {
        const next = (current + 1) % GALLERY.length
        const carousel = carouselRef.current
        const card = carousel?.querySelector<HTMLElement>(`[data-gallery-index="${next}"]`)
        if (carousel && card) {
          carousel.scrollTo({
            left: card.offsetLeft - (carousel.clientWidth - card.clientWidth) / 2,
            behavior: 'smooth',
          })
        }
        return next
      })
    }, 3600)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="gallery" className="scroll-mt-28 overflow-hidden bg-ink py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 md:gap-10 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-4">
            <Eyebrow>Gallery</Eyebrow>
            <h2 className="text-balance font-heading text-4xl font-bold tracking-[-0.5px] text-paper md:text-5xl">
              Inside our classrooms
            </h2>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <button type="button" onClick={() => scrollToItem(active - 1)} className="flex size-12 items-center justify-center rounded-full border border-gold/30 text-gold transition-all hover:bg-gold hover:text-ink" aria-label="Previous gallery image">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" onClick={() => scrollToItem(active + 1)} className="flex size-12 items-center justify-center rounded-full border border-gold/30 text-gold transition-all hover:bg-gold hover:text-ink" aria-label="Next gallery image">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
        <p className="max-w-md -mt-3 text-pretty leading-relaxed text-muted-foreground md:text-lg">
          Swipe through moments from our live training, classroom sessions and learner community.
        </p>
      </div>
      <div
        ref={carouselRef}
        className="mt-7 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={() => {
          const carousel = carouselRef.current
          if (!carousel) return
          const center = carousel.scrollLeft + carousel.clientWidth / 2
          const cards = Array.from(carousel.querySelectorAll<HTMLElement>('[data-gallery-index]'))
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
          setActive(closest)
        }}
      >
        <div className="flex w-max gap-3 px-[11vw] md:gap-5 md:px-[calc((100vw-1280px)/2+32px)]">
          {GALLERY.map((item, index) => (
            <button
              key={item.caption}
              type="button"
              data-gallery-index={index}
              onClick={() => scrollToItem(index)}
              className={`relative aspect-[4/5] w-[78vw] max-w-[22rem] shrink-0 overflow-hidden rounded-[1.25rem] border bg-surface text-left shadow-[0_18px_50px_rgba(0,0,0,0.28)] transition-all duration-500 sm:aspect-[5/4] sm:w-[26rem] md:w-[32rem] ${active === index ? 'border-gold/70 scale-[1]' : 'border-gold/15 scale-[0.96]'}`}
              aria-label={`View ${item.caption}`}
            >
              <Image src={item.src as string} alt={item.alt} fill sizes="(min-width: 768px) 32rem, 78vw" className="object-cover transition-transform duration-700 hover:scale-[1.03]" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
              <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="rounded-full border border-gold/30 bg-ink/90 px-4 py-2 text-sm font-semibold text-paper backdrop-blur-md">{item.caption}</span>
                <span className="flex size-9 items-center justify-center rounded-full bg-gold text-sm font-bold text-ink">{String(index + 1).padStart(2, '0')}</span>
              </figcaption>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 sm:hidden">
        <button type="button" onClick={() => scrollToItem(active - 1)} className="flex size-12 items-center justify-center rounded-full border border-gold/30 text-gold" aria-label="Previous gallery image">
          <ChevronLeft className="size-5" />
        </button>
        <span className="min-w-16 text-center text-xs font-bold tracking-[0.18em] text-gold">{active + 1} / {GALLERY.length}</span>
        <button type="button" onClick={() => scrollToItem(active + 1)} className="flex size-12 items-center justify-center rounded-full border border-gold/30 text-gold" aria-label="Next gallery image">
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  )
}
