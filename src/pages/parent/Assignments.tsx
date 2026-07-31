import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const children = ['Tunde Adebayo (SS1A)', 'Ngozi Adebayo (Primary 4)']
const items: { subject: string; title: string; due: string; status: string; grade?: string }[] = [
  { subject: 'Mathematics', title: 'Quadratic equations worksheet', due: 'Aug 02, 2026', status: 'Pending' },
  { subject: 'English Language', title: 'Comprehension passage 4', due: 'Aug 03, 2026', status: 'Pending' },
  { subject: 'Chemistry', title: 'Lab report — titration', due: 'Jul 29, 2026', status: 'Submitted' },
  { subject: 'Biology', title: 'Cell structure diagram', due: 'Jul 20, 2026', status: 'Graded', grade: '18/20' },
]
const statusStyle: Record<string, string> = { Pending: 'border-line text-ink-muted', Submitted: 'border-accent/40 text-accent', Graded: 'border-accent-gold/40 text-accent-gold' }

export default function ParentAssignments() {
  const [child, setChild] = useState(children[0])
  return (
    <PortalPage roleLabel="Parent" backTo="/parent" eyebrow="Assignments" title="Assignment status">
      <div className="mb-6 flex flex-wrap gap-2">
        {children.map((c) => (
          <button key={c} onClick={() => setChild(c)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${child === c ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {items.map((a) => (
          <div key={a.title} className="flex flex-col gap-3 rounded-2xl border border-line p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs text-ink-faint">{a.subject}</p>
              <p className="mt-1 font-display text-ink">{a.title}</p>
              <p className="mt-1 text-xs text-ink-muted">Due {a.due}</p>
            </div>
            <div className="flex items-center gap-3">
              {a.grade && <span className="font-mono text-sm text-ink">{a.grade}</span>}
              <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${statusStyle[a.status]}`}>{a.status}</span>
            </div>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
