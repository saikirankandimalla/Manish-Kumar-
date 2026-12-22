import Image from 'next/image'
import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Eyebrow } from './primitives'

type GalleryItem = { src?: string; alt: string; caption: string; className?: string }
type VideoItem = { videoId: string; title: string; description: string }

const GALLERY: GalleryItem[] = [
  {
    src: 'https://thomestowers.com/wp-content/uploads/2026/06/IMG_9210-scaled.jpg',
    alt: 'HSRE students and team at a training event',
    caption: 'Training event',
    className: 'sm:col-span-2 sm:row-span-2',
  },
  {
    src: 'https://thomestowers.com/wp-content/uploads/2026/06/IMG_9222-scaled.jpg',
    alt: 'Real estate classroom learning session',
    caption: 'Classroom session',
  },
  {
    src: 'https://thomestowers.com/wp-content/uploads/2026/06/IMG_9212-scaled.jpg',
    alt: 'HSRE students during a group training',
    caption: 'Hyderabad batch',
  },
  {
    src: 'https://thomestowers.com/wp-content/uploads/2026/06/IMG_8109-scaled.jpg',
    alt: 'Student receiving a certificate',
    caption: 'Certificate ceremony',
  },
  {
    src: 'https://thomestowers.com/wp-content/uploads/2026/06/IMG_20251130_123518-scaled.jpg',
    alt: 'HSRE site visit with students',
    caption: 'Site visit',
  },
  {
    src: 'https://thomestowers.com/wp-content/uploads/2026/06/IMG_0297-scaled.jpg',
    alt: 'Outdoor real estate field training',
    caption: 'Field learning',
  },
  {
    src: 'https://thomestowers.com/wp-content/uploads/2026/06/IMG_20251214_125219.jpg',
    alt: 'Mentor interacting with training participants',
    caption: 'Mentor session',
  },
  {
    src: 'https://thomestowers.com/wp-content/uploads/2026/06/IMG_8163-scaled.jpg',
    alt: 'Real estate training group photograph',
    caption: 'Training batch',
  },
]

const VIDEOS: VideoItem[] = [
  {
    videoId: '9VcNw5H_vf0',
    title: 'Offline training',
    description: 'In-person real estate training at Hyderabad School of Real Estate.',
  },
  {
    videoId: 'NYb67iLQIUM',
    title: 'Site visit training',
    description: 'Property site visit and field training with HSRE.',
  },
  {
    videoId: '1ZyC6p4m53U',
    title: 'Real estate training',
    description: 'Watch more practical real estate learning from HSRE.',
  },
]

function GalleryTile({ item }: { item: GalleryItem }) {
  return (
    <figure className={cn('relative min-h-56 overflow-hidden rounded-2xl border border-gold/20 bg-surface', item.className)}>
      {item.src ? (
        <Image src={item.src} alt={item.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
      ) : (
        <div className="flex h-full min-h-56 flex-col items-center justify-center gap-2 border border-dashed border-input text-muted-foreground">
          <ImageIcon className="size-6" aria-hidden="true" />
          <span className="text-sm">Photo coming soon</span>
        </div>
      )}
      <figcaption className="absolute bottom-3 left-3 rounded-full border border-gold/30 bg-ink/95 px-3 py-1 text-xs font-medium text-paper">
        {item.caption}
      </figcaption>
    </figure>
  )
}

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-28 bg-ink py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <Eyebrow>Gallery</Eyebrow>
            <h2 className="text-balance font-heading text-4xl font-semibold tracking-tight text-paper md:text-5xl">
              Inside our classrooms
            </h2>
          </div>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Moments and training highlights across Telangana, Andhra Pradesh and Dubai.
          </p>
        </div>
        <div className="grid auto-rows-[14rem] gap-4 sm:grid-cols-4">
          {GALLERY.map((item) => (
            <GalleryTile key={item.caption} item={item} />
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {VIDEOS.map((video) => (
            <article key={video.title} className="overflow-hidden rounded-2xl border border-gold/20 bg-surface">
              <div className="aspect-video">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${video.videoId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-col gap-2 px-5 py-5">
                <h3 className="font-heading text-xl font-semibold text-paper">{video.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
