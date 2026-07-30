import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const upcoming = [
  { subject: 'Mathematics', date: 'Aug 04, 2026', duration: '90 min', status: 'Scheduled' },
  { subject: 'Chemistry', date: 'Aug 06, 2026', duration: '75 min', status: 'Scheduled' },
  { subject: 'English Language', date: 'Aug 08, 2026', duration: '90 min', status: 'Scheduled' },
]

const past = [
  { subject: 'Biology', date: 'Jun 12, 2026', score: '84 / 100' },
  { subject: 'Physics', date: 'Jun 10, 2026', score: '77 / 100' },
  { subject: 'Literature', date: 'Jun 08, 2026', score: '91 / 100' },
]

const sampleQuestion = {
  prompt: 'Which of the following is a noble gas?',
  options: ['Chlorine', 'Neon', 'Sodium', 'Oxygen'],
}

export default function StudentExams() {
  const [demoOpen, setDemoOpen] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <PortalPage
      roleLabel="Student"
      backTo="/student"
      eyebrow="Exams"
      title="Upcoming and past exams"
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr,1fr]">
        <div>
          <h2 className="mb-4 font-display text-lg text-ink">Upcoming</h2>
          <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {upcoming.map((e) => (
              <div key={e.subject} className="flex items-center justify-between bg-surface px-5 py-4">
                <div>
                  <p className="font-display text-ink">{e.subject}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{e.date} · {e.duration}</p>
                </div>
                <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-ink-muted">
                  {e.status}
                </span>
              </div>
            ))}
          </div>

          <h2 className="mb-4 mt-10 font-display text-lg text-ink">Past results</h2>
          <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {past.map((e) => (
              <div key={e.subject} className="flex items-center justify-between bg-surface px-5 py-4">
                <p className="font-display text-ink">{e.subject}</p>
                <div className="text-right">
                  <p className="font-mono text-sm text-ink">{e.score}</p>
                  <p className="text-xs text-ink-faint">{e.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass h-fit rounded-2xl p-6">
          <span className="eyebrow">Secure exam interface</span>
          <h3 className="mt-3 font-display text-lg text-ink">Try a sample question</h3>
          <p className="mt-2 text-sm text-ink-muted">A preview of how the real online exam will look and behave.</p>

          {!demoOpen ? (
            <button onClick={() => setDemoOpen(true)} className="btn-primary mt-5 w-full">
              Launch demo question
            </button>
          ) : (
            <div className="mt-5">
              <p className="text-sm font-medium text-ink">{sampleQuestion.prompt}</p>
              <div className="mt-4 space-y-2">
                {sampleQuestion.options.map((opt, i) => (
                  <button
                    key={opt}
                    onClick={() => setSelected(i)}
                    className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                      selected === i ? 'border-accent bg-accent/10 text-ink' : 'border-line text-ink-muted hover:text-ink'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {selected !== null && (
                <p className="mt-4 font-mono text-xs text-accent-gold">
                  {selected === 1 ? 'Correct — Neon is a noble gas.' : 'Not quite — the answer is Neon.'}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </PortalPage>
  )
}
