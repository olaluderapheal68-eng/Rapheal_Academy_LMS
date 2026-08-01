import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import AdmissionExamFlow from '@/components/AdmissionExamFlow'

const requirements = [
  'Completed application form',
  'Birth certificate or valid age declaration',
  '2 most recent school report cards (transfer students)',
  '2 passport photographs',
  'Immunization record',
  'Non-refundable application fee receipt',
]

const process = [
  { step: '01', title: 'Apply online', body: 'Submit the application form below with your child\u2019s details and documents.' },
  { step: '02', title: 'Entrance assessment', body: 'Age-appropriate assessment in literacy and numeracy, scheduled within 5 working days.' },
  { step: '03', title: 'Interview', body: 'A short conversation with the child and parents/guardians with the division head.' },
  { step: '04', title: 'Offer & enrollment', body: 'Offers go out within a week; enrollment is confirmed once tuition deposit is received.' },
]

const tuition = [
  { division: 'Nursery', range: '\u20a6420,000 – \u20a6520,000 / term' },
  { division: 'Primary', range: '\u20a6480,000 – \u20a6600,000 / term' },
  { division: 'Secondary', range: '\u20a6650,000 – \u20a6820,000 / term' },
  { division: 'College', range: '\u20a6780,000 – \u20a6960,000 / term' },
]

const forms = [
  { name: 'Application Form (PDF)', size: '3 KB', href: '/downloads/application-form.pdf' },
  { name: 'Medical & Immunization Form (PDF)', size: '3 KB', href: '/downloads/medical-immunization-form.pdf' },
  { name: 'Tuition Payment Schedule (PDF)', size: '3 KB', href: '/downloads/tuition-payment-schedule.pdf' },
]

const faqs = [
  { q: 'When does the 2026/2027 admissions cycle close?', a: 'Applications are reviewed on a rolling basis until all places are filled, typically by early August.' },
  { q: 'Is the entrance assessment compulsory for Nursery?', a: 'No — Nursery applicants (ages 2–4) are assessed through a short play-based observation instead.' },
  { q: 'Do you offer scholarships or bursaries?', a: 'A limited number of merit-based scholarships are available for Secondary and College applicants.' },
]

export default function Admissions() {
  const [applicant, setApplicant] = useState<{ name: string; division: string } | null>(null)
  const [name, setName] = useState('')
  const [division, setDivision] = useState('')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !division) return
    setApplicant({ name, division })
  }

  const restart = () => {
    setApplicant(null)
    setName('')
    setDivision('')
  }

  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero
        eyebrow="Admissions"
        title="Apply in four steps, hear back within two weeks"
        body="From your first application to your child\u2019s first day — here's exactly what to expect and what to prepare."
      />

      {/* Requirements + Process */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
          <div className="glass rounded-2xl p-7">
            <span className="eyebrow">What you'll need</span>
            <h3 className="mt-3 font-display text-xl text-ink">Admission requirements</h3>
            <ul className="mt-5 space-y-3">
              {requirements.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm text-ink-muted">
                  <span className="mt-1 text-accent-gold">◆</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {process.map((p) => (
              <div key={p.step} className="rounded-2xl border border-line p-6">
                <span className="font-mono text-sm text-accent">{p.step}</span>
                <h4 className="mt-2 font-display text-lg text-ink">{p.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tuition overview */}
      <section className="border-t border-line bg-void-soft">
        <div className="mx-auto max-w-5xl px-6 py-20 lg:px-10 lg:py-24">
          <span className="eyebrow">Tuition overview</span>
          <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Per-term fees by division</h2>
          <p className="mt-4 text-sm text-ink-muted">Includes tuition, library and ICT access. Excludes boarding, transport and uniforms.</p>
          <div className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {tuition.map((t) => (
              <div key={t.division} className="flex items-center justify-between bg-surface px-6 py-4">
                <span className="font-display text-ink">{t.division}</span>
                <span className="font-mono text-sm text-ink-muted">{t.range}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloadable forms */}
      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-10 lg:py-24">
        <span className="eyebrow">Downloadable forms</span>
        <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Paperwork, ready in advance</h2>
        <div className="mt-8 space-y-3">
          {forms.map((f) => (
            <a
              key={f.name}
              href={f.href}
              download
              className="flex items-center justify-between rounded-xl border border-line px-6 py-4 transition-colors hover:border-accent/40"
            >
              <span className="text-sm text-ink">{f.name}</span>
              <span className="flex items-center gap-3">
                <span className="font-mono text-xs text-ink-faint">{f.size}</span>
                <span className="rounded-full border border-accent/40 px-3 py-1 font-mono text-[11px] text-accent">Download</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Online application */}
      <section className="border-t border-line bg-void-soft">
        <div className="mx-auto max-w-2xl px-6 py-20 lg:px-10 lg:py-24">
          <span className="eyebrow">Start your application</span>
          <h2 className="mt-3 font-display text-3xl text-ink">Apply now</h2>
          {applicant ? (
            <div className="mt-8">
              <AdmissionExamFlow applicant={applicant} onRestart={restart} />
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Child's full name"
                  className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                />
                <input required type="date" aria-label="Date of birth" className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
              </div>
              <select
                required
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink focus:outline-none"
              >
                <option value="" disabled>Applying for division…</option>
                <option>Nursery</option>
                <option>Primary</option>
                <option>Secondary</option>
                <option>College</option>
              </select>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required type="email" placeholder="Parent/guardian email" className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
                <input required type="tel" placeholder="Phone number" className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
              </div>
              <button type="submit" className="btn-primary w-full sm:w-auto">Submit application</button>
              <p className="font-mono text-[11px] text-ink-faint">
                Choosing Primary, Secondary or College schedules a real timed entrance exam next — set by the
                subject teacher for that division.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-3xl px-6 py-20 lg:px-10 lg:py-24">
        <span className="eyebrow">Admissions FAQs</span>
        <h2 className="mt-3 font-display text-3xl text-ink">Quick answers</h2>
        <div className="mt-8 space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border border-line p-5">
              <summary className="cursor-pointer list-none font-display text-ink marker:content-none">
                {f.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <Link to="/faq" className="mt-6 inline-block text-sm text-accent hover:underline">
          See all FAQs →
        </Link>
      </section>

      <Footer />
    </div>
  )
}
