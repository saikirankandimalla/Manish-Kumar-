import { Building2, FileCheck2, Handshake, LineChart, MapPinned, Route } from 'lucide-react'
import { Eyebrow } from './primitives'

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
  return (
    <section id="curriculum" className="scroll-mt-28 bg-ink-soft py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <Eyebrow>Curriculum</Eyebrow>
          <h2 className="text-balance font-heading text-4xl font-semibold leading-tight tracking-tight text-paper md:text-5xl">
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
    </section>
  )
}
