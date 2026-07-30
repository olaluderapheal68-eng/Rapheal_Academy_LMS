import { Link } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

const divisions = [
  {
    level: 'Nursery',
    age: 'Ages 2–5',
    body: 'Play-based early learning across language, numeracy readiness, motor skills and social development.',
    subjects: ['Phonics', 'Numeracy play', 'Creative arts', 'Motor skills'],
  },
  {
    level: 'Primary',
    age: 'Ages 6–11',
    body: 'A structured core curriculum building fluency in literacy, numeracy, science and the arts.',
    subjects: ['English', 'Mathematics', 'Basic science', 'Social studies', 'ICT', 'Arts'],
  },
  {
    level: 'Secondary',
    age: 'Ages 12–17',
    body: 'WAEC and IGCSE-aligned subjects with dedicated university-prep counselling from JSS 3.',
    subjects: ['Sciences', 'Humanities', 'Commercial', 'Technical/vocational', 'Languages'],
  },
  {
    level: 'College',
    age: 'Ages 16–18',
    body: 'Advanced placement tracks and career-pathway electives in the two years before graduation.',
    subjects: ['AP Sciences', 'AP Humanities', 'Career pathways', 'Independent research'],
  },
]

const departments = [
  'Mathematics', 'Sciences', 'Languages & Literature', 'Humanities',
  'Creative & Performing Arts', 'ICT & Computing', 'Physical Education', 'Guidance & Counselling',
]

export default function Academics() {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero
        eyebrow="Academics"
        title="One curriculum, built to carry a student from age 2 to graduation"
        body="Four divisions, each handed off deliberately — so nothing a student learned in Primary gets re-taught from scratch in Secondary."
      />

      {/* Divisions */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="grid gap-6 lg:grid-cols-2">
          {divisions.map((d) => (
            <div key={d.level} className="glass rounded-2xl p-7">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-2xl text-ink">{d.level}</h3>
                <span className="font-mono text-xs text-accent-gold">{d.age}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{d.body}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {d.subjects.map((s) => (
                  <span key={s} className="rounded-full border border-line px-3 py-1 text-xs text-ink-muted">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning approach */}
      <section className="border-t border-line bg-void-soft">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center lg:px-10 lg:py-24">
          <span className="eyebrow">Our learning approach</span>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
            Small classes, continuous assessment, no surprises at report card time
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Class sizes are capped near 24. Every assignment and test result feeds the
            gradebook the same week it&rsquo;s graded, so parents and students see progress
            building all term — not just at the end of it.
          </p>
        </div>
      </section>

      {/* Departments */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="mb-10 max-w-xl">
          <span className="eyebrow">Departments</span>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">Faculty by department</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {departments.map((d) => (
            <span key={d} className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm text-ink-muted">
              {d}
            </span>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center lg:px-10 lg:py-20">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">Ready to apply for a division?</h2>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/admissions" className="btn-primary">Start an application</Link>
            <Link to="/faq" className="btn-ghost">Read admissions FAQs</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
