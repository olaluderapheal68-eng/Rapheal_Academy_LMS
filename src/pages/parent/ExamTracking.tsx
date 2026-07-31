import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const children = ['Tunde Adebayo (SS1A)', 'Ngozi Adebayo (Primary 4)']
const upcoming = [
  { subject: 'Mathematics', date: 'Aug 04, 2026' },
  { subject: 'Chemistry', date: 'Aug 06, 2026' },
  { subject: 'English Language', date: 'Aug 08, 2026' },
]
const past = [
  { subject: 'Biology', date: 'Jun 12, 2026', score: '84 / 100' },
  { subject: 'Physics', date: 'Jun 10, 2026', score: '77 / 100' },
  { subject: 'Literature', date: 'Jun 08, 2026', score: '91 / 100' },
]

export default function ExamTracking() {
  const [child, setChild] = useState(children[0])
  return (
    <PortalPage roleLabel="Parent" backTo="/parent" eyebrow="Exam tracking" title="Exam performance overview">
      <div className="mb-6 flex flex-wrap gap-2">
        {children.map((c) => (
          <button key={c} onClick={() => setChild(c)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${child === c ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 font-display text-lg text-ink">Upcoming</h2>
          <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {upcoming.map((e) => (
              <div key={e.subject} className="flex items-center justify-between bg-surface px-5 py-4">
                <p className="font-display text-ink">{e.subject}</p>
                <span className="font-mono text-xs text-ink-muted">{e.date}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 font-display text-lg text-ink">Past results</h2>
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
      </div>
    </PortalPage>
  )
}
