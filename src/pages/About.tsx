import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

const values = [
  { title: 'Integrity', body: 'We say what we mean and hold ourselves to it, in the classroom and out.' },
  { title: 'Curiosity', body: 'Questions are welcomed further than answers — we teach students to keep asking.' },
  { title: 'Community', body: 'A school is a shared responsibility between staff, students, and every parent.' },
  { title: 'Excellence', body: 'High standards, applied consistently, not just at exam time.' },
]

const achievements = [
  { value: '18', label: 'Years accredited' },
  { value: '96%', label: 'University placement rate' },
  { value: '40+', label: 'National & regional awards' },
  { value: '1,240+', label: 'Students across 4 divisions' },
]

const accreditations = [
  'Federal Ministry of Education',
  'WAEC Approved Centre',
  'Cambridge International',
  'Council of British International Schools',
]

export default function About() {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero
        eyebrow="About Rapheal Academy"
        title="Founded on one idea: every learner deserves to be known"
        body="Since 2008, Rapheal Academy has grown from a single primary block to a full Nursery-through-College campus — without losing the part where teachers know every student by name."
      />

      {/* History */}
      <section className="mx-auto max-w-5xl px-6 pb-20 lg:px-10">
        <div className="glass rounded-2xl p-8 lg:p-10">
          <span className="eyebrow">Our history</span>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Rapheal Academy opened its doors in 2008 with 60 pupils and four classrooms.
            As demand grew across Lagos, so did the campus — a secondary block in 2013, a
            science and ICT wing in 2018, and a college-preparatory track in 2022. What
            hasn&rsquo;t changed is the founding commitment: small class sizes, teachers
            who stay for years rather than terms, and a curriculum that\u2019s reviewed every
            single year rather than left to run on autopilot.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-t border-line bg-void-soft">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div className="glass rounded-2xl p-8">
            <span className="eyebrow">Vision</span>
            <h2 className="mt-3 font-display text-2xl text-ink">
              To be the reference point for holistic education in West Africa.
            </h2>
          </div>
          <div className="glass rounded-2xl p-8">
            <span className="eyebrow">Mission</span>
            <h2 className="mt-3 font-display text-2xl text-ink">
              To equip every learner with the character, competence, and confidence to lead.
            </h2>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="mb-14 max-w-xl">
          <span className="eyebrow">What we hold to</span>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">Our core values</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="glass rounded-2xl p-6">
              <h3 className="font-display text-lg text-ink">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Principal's message */}
      <section className="border-t border-line bg-void-soft">
        <div className="mx-auto max-w-4xl px-6 py-20 lg:px-10 lg:py-24">
          <span className="eyebrow">A note from the principal</span>
          <blockquote className="mt-6 font-display text-2xl leading-snug text-ink lg:text-3xl">
            &ldquo;We don&rsquo;t measure a good term by test scores alone. We measure it by
            how many students walked in more curious than they walked out.&rdquo;
          </blockquote>
          <p className="mt-6 text-sm font-semibold text-ink">Dr. Amara Nwosu</p>
          <p className="font-mono text-xs text-ink-faint">Principal, Rapheal Academy</p>
        </div>
      </section>

      {/* Achievements */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-2 gap-8 rounded-2xl border border-line p-8 lg:grid-cols-4 lg:p-10">
          {achievements.map((a) => (
            <div key={a.label} className="text-center">
              <p className="font-display text-3xl text-ink lg:text-4xl">{a.value}</p>
              <p className="mt-1 text-xs text-ink-muted">{a.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Accreditations */}
      <section className="border-t border-line pb-20 pt-16 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="eyebrow text-center">Accredited &amp; recognized by</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {accreditations.map((a) => (
              <span key={a} className="rounded-full border border-line px-5 py-2.5 font-mono text-xs text-ink-muted">
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
