import { Link } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

const announcements = [
  { tag: 'Announcement', title: 'Term 2 resumption date confirmed for all levels', date: 'Jul 21, 2026' },
  { tag: 'Admissions', title: 'Applications for the 2026/2027 session now open', date: 'Jul 10, 2026' },
  { tag: 'Announcement', title: 'New ICT lab opens in the Secondary block', date: 'Jun 28, 2026' },
]

const events = [
  { date: 'Aug 04', title: 'Inter-house sports day', location: 'Main sports field' },
  { date: 'Aug 15', title: 'Parent-teacher conferences', location: 'Assembly hall' },
  { date: 'Sep 02', title: 'Founders\u2019 Day celebration', location: 'Whole campus' },
  { date: 'Sep 20', title: 'College open house', location: 'College block' },
]

const blog = [
  { title: 'Why we cap class sizes at 24', excerpt: 'A look at the research behind our smallest-class policy and what it means day to day.' },
  { title: 'Inside the new science wing', excerpt: 'A tour of the labs that opened this term, and how they change practicals.' },
  { title: 'Preparing for WAEC: a parent\u2019s checklist', excerpt: 'What Secondary parents can do at home to support exam term.' },
]

export default function News() {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero
        eyebrow="News & Events"
        title="What's happening on campus, this week and this term"
      />

      {/* Announcements */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="mb-8 max-w-xl">
          <span className="eyebrow">Announcements</span>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {announcements.map((n) => (
            <div key={n.title} className="glass rounded-2xl p-6">
              <span className="font-mono text-xs text-accent-gold">{n.tag}</span>
              <h3 className="mt-3 font-display text-lg leading-snug text-ink">{n.title}</h3>
              <p className="mt-4 font-mono text-xs text-ink-faint">{n.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming events */}
      <section className="border-t border-line bg-void-soft">
        <div className="mx-auto max-w-5xl px-6 py-20 lg:px-10 lg:py-24">
          <span className="eyebrow">Upcoming events</span>
          <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Mark your calendar</h2>
          <div className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {events.map((e) => (
              <div key={e.title} className="flex items-center gap-6 bg-surface px-6 py-5">
                <span className="font-mono text-sm text-accent">{e.date}</span>
                <div className="flex-1">
                  <p className="font-display text-ink">{e.title}</p>
                  <p className="text-xs text-ink-muted">{e.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="eyebrow">Recent moments</span>
            <h2 className="mt-3 font-display text-2xl text-ink sm:text-3xl">From the gallery</h2>
          </div>
          <Link to="/gallery" className="btn-ghost !px-5 !py-2.5 text-xs">Full gallery →</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-xl border border-line bg-gradient-to-br from-violet-500/10 to-gold-400/10" />
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="border-t border-line bg-void-soft">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <span className="eyebrow">From the blog</span>
          <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Longer reads</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {blog.map((b) => (
              <div key={b.title} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-display text-lg text-ink">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{b.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
