import { MobileStickyCta, SiteFooter } from '@/components/hsre/closing'
import { Curriculum } from '@/components/hsre/curriculum'
import { Gallery } from '@/components/hsre/gallery'
import { Hero } from '@/components/hsre/hero'
import { InstagramFeed } from '@/components/hsre/instagram-feed'
import { Mentor } from '@/components/hsre/mentor'
import { Registration } from '@/components/hsre/registration'
import { SiteHeader } from '@/components/hsre/site-header'

const instagramPosts = [
  { url: 'https://www.instagram.com/reel/DS2FTZLE_VE/', title: 'Real estate reel' },
  { url: 'https://www.instagram.com/reel/Dg2a39CBv2m/', title: 'Training reel' },
  { url: 'https://www.instagram.com/reel/Dap97AdT7me/', title: 'Learning reel' },
  { url: 'https://www.instagram.com/reel/DafXE2SRtww/', title: 'Mentor reel' },
  { url: 'https://www.instagram.com/reel/DZwN-39xdsy/', title: 'Classroom reel' },
  { url: 'https://www.instagram.com/reel/DZSgG_9TYHF/', title: 'Real estate reel' },
]

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Curriculum />
        <Mentor />
        <Gallery />
        <InstagramFeed posts={instagramPosts} />
        <Registration />
      </main>
      <SiteFooter />
      <MobileStickyCta />
    </>
  )
}
