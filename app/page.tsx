import { MobileStickyCta, SiteFooter } from '@/components/hsre/closing'
import { Curriculum } from '@/components/hsre/curriculum'
import { Gallery } from '@/components/hsre/gallery'
import { Hero } from '@/components/hsre/hero'
import { Mentor } from '@/components/hsre/mentor'
import { Registration } from '@/components/hsre/registration'
import { SiteHeader } from '@/components/hsre/site-header'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Curriculum />
        <Mentor />
        <Gallery />
        <Registration />
      </main>
      <SiteFooter />
      <MobileStickyCta />
    </>
  )
}
