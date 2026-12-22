import Image from 'next/image'

type InstagramPost = {
  url: string
  title: string
}

const REEL_IMAGES = [
  'https://thomestowers.com/wp-content/uploads/2026/06/IMG_9210-scaled.jpg',
  'https://thomestowers.com/wp-content/uploads/2026/06/IMG_9222-scaled.jpg',
  'https://thomestowers.com/wp-content/uploads/2026/06/IMG_9212-scaled.jpg',
  'https://thomestowers.com/wp-content/uploads/2026/06/IMG_8109-scaled.jpg',
  'https://thomestowers.com/wp-content/uploads/2026/06/IMG_0297-scaled.jpg',
  'https://thomestowers.com/wp-content/uploads/2026/06/IMG_20251214_125219.jpg',
]

export function InstagramFeed({ posts }: { posts: InstagramPost[] }) {
  return (
    <section className="bg-ink-soft py-12 md:py-16" aria-label="Instagram reels">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-6">
          {posts.map((post, index) => (
            <a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open Instagram reel: ${post.title}`}
              className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-gold/20 bg-surface shadow-[0_16px_40px_rgba(0,0,0,0.24)]"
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
