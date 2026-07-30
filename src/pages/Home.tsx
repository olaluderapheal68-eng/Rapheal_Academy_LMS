import { Link } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const stats = [
  { value: '1,240+', label: 'Students enrolled' },
  { value: '96%', label: 'University placement' },
  { value: '82', label: 'Certified teaching staff' },
  { value: '18', label: 'Years of accreditation' },
]

const programs = [
  { level: 'Nursery', age: 'Ages 2–5', body: 'Play-based early learning that builds language, motor skills and curiosity.' },
  { level: 'Primary', age: 'Ages 6–11', body: 'A structured core curriculum in literacy, numeracy, science and the arts.' },
  { level: 'Secondary', age: 'Ages 12–17', body: 'WAEC/IGCSE-aligned subjects with dedicated university-prep counselling.' },
  { level: 'College', age: 'Ages 16–18', body: 'Advanced placement tracks and career-pathway electives before graduation.' },
]

const testimonials = [
  {
    quote: 'The parent portal changed how we stay involved — attendance and grades the same day, not weeks later.',
    name: 'Mrs. Folake Adeyemi',
    role: 'Parent, SS 2',
  },
  {
    quote: 'I can see every deadline and result in one place. No more asking teachers to repeat themselves.',
    name: 'Tunde A.',
    role: 'Student, SS 1',
  },
  {
    quote: 'Grading and attendance used to eat my evenings. Now it takes minutes between classes.',
    name: 'Mr. Chidi Okonkwo',
    role: 'Mathematics Teacher',
  },
]

const news = [
  { tag: 'Announcement', title: 'Term 2 resumption date confirmed for all levels', date: 'Jul 21, 2026' },
  { tag: 'Event', title: 'Inter-house sports day opens registration', date: 'Jul 18, 2026' },
  { tag: 'Admissions', title: 'Applications for the 2026/2027 session now open', date: 'Jul 10, 2026' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 lg:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 lg:grid-cols-[1.1fr,0.9fr] lg:px-10 lg:pb-24">
          <div>
            <span className="eyebrow inline-block animate-fadeUp">Rapheal Academy · Est. 2008</span>
            <h1
              className="mt-6 animate-fadeUp font-display text-4xl leading-[1.1] text-ink sm:text-5xl lg:text-[3.4rem]"
              style={{ animationDelay: '80ms' }}
            >
              Where every learner is
              <br /> <em className="text-accent not-italic">known, taught, and tracked.</em>
            </h1>
            <p
              className="mt-6 max-w-lg animate-fadeUp text-base leading-relaxed text-ink-muted"
              style={{ animationDelay: '160ms' }}
            >
              An international-standard school from Nursery to College — and the one
              system that keeps admins, teachers, students and parents in sync every
              single day.
            </p>
            <div
              className="mt-8 flex animate-fadeUp flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '240ms' }}
            >
              <Link to="/admissions" className="btn-primary">
                Apply Now
              </Link>
              <Link to="/contact" className="btn-gold">
                Book a Tour
              </Link>
              <Link to="/login" className="btn-ghost">
                Login
              </Link>
            </div>
          </div>

          {/* Signature visual: campus blueprint / no stock photography needed */}
          <div className="relative animate-fadeUp" style={{ animationDelay: '200ms' }}>
            <div className="glass aspect-[4/3] overflow-hidden rounded-3xl p-1">
              <svg viewBox="0 0 480 360" className="h-full w-full rounded-[20px]" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgb(var(--surface-raised))" />
                    <stop offset="100%" stopColor="rgb(var(--bg-soft))" />
                  </linearGradient>
                </defs>
                <rect width="480" height="360" fill="url(#skyGrad)" />
                <g opacity="0.9" stroke="rgb(var(--accent))" strokeWidth="1.4" fill="none">
                  <rect x="60" y="150" width="140" height="150" />
                  <rect x="220" y="110" width="90" height="190" />
                  <rect x="330" y="170" width="100" height="130" />
                  <path d="M60 150 L130 100 L200 150" />
                  <path d="M220 110 L265 70 L310 110" />
                </g>
                <g stroke="rgb(var(--accent-gold))" strokeWidth="1.1" opacity="0.7">
                  <line x1="80" y1="190" x2="80" y2="290" />
                  <line x1="110" y1="190" x2="110" y2="290" />
                  <line x1="140" y1="190" x2="140" y2="290" />
                  <line x1="170" y1="190" x2="170" y2="290" />
                  <line x1="240" y1="150" x2="240" y2="290" />
                  <line x1="270" y1="150" x2="270" y2="290" />
                  <line x1="350" y1="200" x2="350" y2="290" />
                  <line x1="380" y1="200" x2="380" y2="290" />
                  <line x1="410" y1="200" x2="410" y2="290" />
                </g>
                <line x1="20" y1="300" x2="460" y2="300" stroke="rgb(var(--line) / var(--line-alpha))" strokeWidth="2" />
              </svg>
            </div>
            <div className="glass absolute -bottom-6 -left-6 rounded-2xl px-5 py-4">
              <p className="font-mono text-xs text-ink-faint">Live this term</p>
              <p className="mt-1 font-display text-xl text-ink">1,240 students · 4 divisions</p>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="border-y border-line bg-surface/40">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-10 lg:grid-cols-4 lg:px-10">
            {stats.map((s) => (
              <div key={s.label} className="text-center lg:text-left">
                <p className="font-display text-3xl text-ink">{s.value}</p>
                <p className="mt-1 text-xs text-ink-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured programs */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="eyebrow">Featured programs</span>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
              Four stages, one continuous curriculum
            </h2>
          </div>
          <Link to="/academics" className="btn-ghost !px-5 !py-2.5 text-xs">
            View academics →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <Link
              key={p.level}
              to="/academics"
              className="group glass flex flex-col rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-accent/40"
            >
              <span className="font-mono text-xs text-accent-gold">{p.age}</span>
              <h3 className="mt-4 font-display text-xl text-ink">{p.level}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{p.body}</p>
              <span className="mt-6 flex items-center gap-2 text-xs font-semibold text-accent">
                Learn more
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-line bg-void-soft">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="mb-14 max-w-xl">
            <span className="eyebrow">From our community</span>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
              What parents, students and teachers say
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="glass rounded-2xl p-7">
                <p className="text-sm leading-relaxed text-ink">“{t.quote}”</p>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="font-mono text-xs text-ink-faint">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Latest news */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="eyebrow">Latest news</span>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">What&rsquo;s happening on campus</h2>
          </div>
          <Link to="/news" className="btn-ghost !px-5 !py-2.5 text-xs">
            All news &amp; events →
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {news.map((n) => (
            <Link key={n.title} to="/news" className="glass group rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-accent/40">
              <span className="font-mono text-xs text-accent-gold">{n.tag}</span>
              <h3 className="mt-3 font-display text-lg leading-snug text-ink">{n.title}</h3>
              <p className="mt-4 font-mono text-xs text-ink-faint">{n.date}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center lg:px-10 lg:py-28">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Ready to see the campus in person?</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-muted">
            Start an admissions application, book a guided tour, or sign in if you&rsquo;re
            already part of the Rapheal Academy community.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/admissions" className="btn-primary">
              Apply Now
            </Link>
            <Link to="/contact" className="btn-gold">
              Book a Tour
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
