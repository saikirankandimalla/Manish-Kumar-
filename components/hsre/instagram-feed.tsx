'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type InstagramPost = {
  url: string
  title: string
}

const REEL_IMAGES = [
  '/images/gallery/event-1.jpg',
  '/images/gallery/event-2.jpg',
  '/images/gallery/event-3.jpg',
  '/images/gallery/event-4.jpg',
  '/images/gallery/event-5.jpg',
  '/images/gallery/event-1.jpg',
]

export function InstagramFeed({ posts }: { posts: InstagramPost[] }) {
  const [activePost, setActivePost] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePost((current) => (current + 1) % posts.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [posts.length])

  useEffect(() => {
    const carousel = carouselRef.current
    const card = carousel?.querySelector<HTMLElement>(`[data-reel-index="${activePost}"]`)
    if (carousel && card) {
      carousel.scrollTo({ left: card.offsetLeft - carousel.offsetLeft - (window.innerWidth < 768 ? window.innerWidth * 0.14 : 32), behavior: 'smooth' })
    }
  }, [activePost])

  const scrollToPost = (direction: -1 | 1) => {
    setActivePost((current) => (current + direction + posts.length) % posts.length)
  }

  return (
    <section className="overflow-hidden bg-ink-soft py-16 md:py-20" aria-label="Instagram reels">
      <div className="mx-auto mb-8 flex max-w-7xl items-end justify-between px-4 md:px-8">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-gold">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true">
              <rect width="18" height="18" x="3" y="3" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            Instagram
          </p>
          <h2 className="font-heading text-3xl font-bold text-paper md:text-4xl">Watch. Learn. Grow.</h2>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => scrollToPost(-1)} className="flex size-11 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-ink" aria-label="Previous reel">
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={() => scrollToPost(1)} className="flex size-11 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-ink" aria-label="Next reel">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
      <div ref={carouselRef} className="overflow-x-auto px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          className="flex gap-3 px-[14vw] md:gap-5 md:px-[calc((100vw-1280px)/2+32px)]"
          aria-live="polite"
        >
          {posts.map((post, index) => (
            <a
              key={`${post.url}-${index}`}
              data-reel-index={index}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open Instagram reel: ${post.title}`}
              className="group relative aspect-[9/16] w-[72vw] max-w-[15rem] shrink-0 overflow-hidden rounded-2xl border border-gold/20 bg-surface shadow-[0_16px_40px_rgba(0,0,0,0.24)] sm:w-[14rem] md:w-[15rem]"
            >
              <Image
                src={REEL_IMAGES[index % REEL_IMAGES.length]}
                alt=""
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <span className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full border border-white/40 bg-ink/70 text-white backdrop-blur-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true">
                  <rect width="18" height="18" x="3" y="3" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <span className="absolute bottom-4 left-4 flex size-12 items-center justify-center rounded-full bg-gold text-ink shadow-lg transition-transform group-hover:scale-110" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 size-5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
