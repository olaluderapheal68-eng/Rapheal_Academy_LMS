import { useState, type FormEvent } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

const vacancies = [
  { title: 'Secondary Mathematics Teacher', type: 'Full-time', dept: 'Mathematics' },
  { title: 'ICT & Computing Instructor', type: 'Full-time', dept: 'ICT' },
  { title: 'School Counsellor', type: 'Full-time', dept: 'Guidance & Counselling' },
  { title: 'Front Desk Administrator', type: 'Full-time', dept: 'Admin' },
  { title: 'Sports Coach (Football)', type: 'Part-time', dept: 'Physical Education' },
]

export default function Careers() {
  const [role, setRole] = useState(vacancies[0].title)
  const [sent, setSent] = useState(false)
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero
        eyebrow="Careers"
        title="Teach, coach, or run the systems behind a growing school"
        body="Rapheal Academy hires year-round for the right candidate. Current openings are listed below."
      />

      <section className="mx-auto max-w-5xl px-6 pb-20 lg:px-10">
        <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
          {vacancies.map((v) => (
            <button
              key={v.title}
              onClick={() => setRole(v.title)}
              className={`flex w-full items-center justify-between px-6 py-5 text-left transition-colors ${
                role === v.title ? 'bg-surface-raised' : 'bg-surface hover:bg-surface-raised'
              }`}
            >
              <div>
                <p className="font-display text-ink">{v.title}</p>
                <p className="mt-1 text-xs text-ink-muted">{v.dept}</p>
              </div>
              <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-ink-muted">
                {v.type}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-void-soft">
        <div className="mx-auto max-w-2xl px-6 py-20 lg:px-10 lg:py-24">
          <span className="eyebrow">Apply online</span>
          <h2 className="mt-3 font-display text-3xl text-ink">Applying for: {role}</h2>
          {sent ? (
            <div className="glass mt-8 rounded-2xl p-8 text-center">
              <p className="font-display text-xl text-ink">Application received</p>
              <p className="mt-2 text-sm text-ink-muted">HR will reach out within 5 working days if shortlisted.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink focus:outline-none">
                {vacancies.map((v) => (
                  <option key={v.title}>{v.title}</option>
                ))}
              </select>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="Full name" className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
                <input required type="email" placeholder="Email address" className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
              </div>
              <input placeholder="LinkedIn or portfolio link (optional)" className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
              <label className="flex items-center justify-between rounded-xl border border-dashed border-line px-4 py-3 text-sm text-ink-muted">
                Attach CV (PDF)
                <input type="file" accept="application/pdf" className="text-xs" />
              </label>
              <button type="submit" className="btn-primary w-full sm:w-auto">Submit application</button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
