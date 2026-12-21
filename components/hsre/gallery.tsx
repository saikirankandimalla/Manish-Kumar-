import Image from 'next/image'
import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Eyebrow } from './primitives'

type GalleryItem = { src?: string; alt: string; caption: string; className?: string }
type VideoItem = { videoId: string; title: string; description: string }

const GALLERY: GalleryItem[] = [
  {
    src: '/images/gallery/IMG_8109.jpg',
    alt: 'Student receiving her Hyderabad School of Real Estate certificate on stage while Manish Kumar applauds',
    caption: 'Certificate ceremony',
    className: 'sm:col-span-2 sm:row-span-2',
  },
  {
    src: '/images/gallery/IMG_9212.jpg',
    alt: 'Graduating batch posing with mentors in the HSRE classroom',
    caption: 'Hyderabad batch',
  },
  {
    src: '/images/gallery/IMG_0297.jpg',
    alt: 'Large group of students giving a thumbs up during an outdoor site visit',
    caption: 'Site visit',
  },
  {
    src: '/images/gallery/IMG_0297.jpg',
    alt: 'Students on a field visit with the HSRE team',
    caption: 'Field learning',
  },
  {
    src: '/images/gallery/IMG_9212.jpg',
    alt: 'HSRE mentors and students after a classroom session',
    caption: 'Classroom session',
  },
]

const VIDEOS: VideoItem[] = [
  {
    videoId: 'M7lc1UVf-VE',
    title: 'Offline training',
    description: 'A preview for the in-person real estate training video.',
  },
  {
    videoId: 'M7lc1UVf-VE',
    title: 'Site visit training',
    description: 'A preview for the property site visit training video.',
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
