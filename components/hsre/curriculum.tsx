'use client'

import { useEffect, useState } from 'react'
import { Building2, FileCheck2, Handshake, LineChart, MapPinned, Route } from 'lucide-react'
import { Eyebrow } from './primitives'

const VIDEOS = [
  { videoId: 'TEZbcIrBmsQ', title: 'HSRE masterclass' },
  { videoId: '9VcNw5H_vf0', title: 'Offline training' },
  { videoId: 'NYb67iLQIUM', title: 'Site visit training' },
  { videoId: '1ZyC6p4m53U', title: 'Real estate training' },
]

const MODULES = [
  {
    icon: Building2,
    title: 'How the industry works',
    body: 'Developers, channel partners, brokers, buyers and investors – who does what, and where the money flows.',
  },
  {
    icon: MapPinned,
    title: 'Reading growth corridors',
    body: 'Why locations grow, how infrastructure shapes demand, and how to read markets across Telangana and Andhra Pradesh.',
  },
  {
    icon: FileCheck2,
    title: 'Documents & approvals',
    body: 'Titles, layouts, RERA and approvals – the basics you need to ask the right questions with confidence.',
  },
  {
    icon: Handshake,
    title: 'Real estate sales careers',
    body: 'The skills behind client conversations, site visits and closing – and how professionals build trust.',
  },
  {
    icon: LineChart,
    title: 'Investment fundamentals',
    body: 'Plots, apartments and villas compared, plus the questions to ask before evaluating any project.',
  },
  {
    icon: Route,
    title: 'Your next steps',
    body: 'A clear roadmap to keep learning and grow inside the real estate industry with HSRE.',
  },
]

export function Curriculum() {
  const [activeVideo, setActiveVideo] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveVideo((current) => (current + 1) % VIDEOS.length)
    }, 2000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="curriculum" className="scroll-mt-28 bg-ink-soft py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 md:px-8">
        <div className="mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-xl border border-gold/30 bg-surface shadow-[0_16px_40px_rgba(212,175,55,0.10)]">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${activeVideo * 100}%)` }}
              aria-live="polite"
            >
              {VIDEOS.map((video) => (
                <div key={video.videoId} className="aspect-video w-full shrink-0">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube.com/embed/${video.videoId}?rel=0&modestbranding=1`}
                    title={video.title}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 flex justify-center gap-2" aria-label="Choose video">
            {VIDEOS.map((video, index) => (
              <button
                key={video.videoId}
                type="button"
                onClick={() => setActiveVideo(index)}
                className={`h-1.5 rounded-full transition-all ${activeVideo === index ? 'w-7 bg-gold' : 'w-1.5 bg-paper/30 hover:bg-paper/60'}`}
                aria-label={`Show ${video.title}`}
                aria-current={activeVideo === index ? 'true' : undefined}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Eyebrow>Curriculum</Eyebrow>
            <h2 className="text-balance font-heading text-4xl font-bold leading-tight tracking-[-0.5px] text-paper md:text-5xl">
              What you will learn
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              One focused live session. The foundations every beginner, investor and aspiring real estate professional
              needs – explained simply.
            </p>
          </div>

          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {MODULES.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex flex-col gap-3 border-t border-border py-8">
                <Icon className="size-6 text-gold" aria-hidden="true" />
                <h3 className="font-heading text-xl font-semibold text-paper">{title}</h3>
                <p className="leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
