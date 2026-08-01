import { useState } from 'react'
import PortalPage from '@/components/PortalPage'
import { children, examsByChild } from '@/lib/children'

export default function ExamTracking() {
  const [childId, setChildId] = useState(children[0].id)
  const { upcoming, past } = examsByChild[childId]

  return (
    <PortalPage roleLabel="Parent" backTo="/parent" eyebrow="Exam tracking" title="Exam performance overview">
      <div className="mb-6 flex flex-wrap gap-2">
        {children.map((c) => (
          <button key={c.id} onClick={() => setChildId(c.id)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${childId === c.id ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
            {c.name} ({c.classLabel})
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
