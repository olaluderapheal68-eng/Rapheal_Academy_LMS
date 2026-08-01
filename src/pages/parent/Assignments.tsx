import { useState } from 'react'
import PortalPage from '@/components/PortalPage'
import { children } from '@/lib/children'
import { useAssignments } from '@/context/AssignmentContext'

const statusStyle: Record<string, string> = { 'Not submitted': 'border-line text-ink-muted', Submitted: 'border-accent/40 text-accent', Graded: 'border-accent-gold/40 text-accent-gold' }

export default function ParentAssignments() {
  const [childId, setChildId] = useState(children[0].id)
  const child = children.find((c) => c.id === childId)!
  const { assignments } = useAssignments()
  const items = assignments.filter((a) => a.student === child.name)

  return (
    <PortalPage roleLabel="Parent" backTo="/parent" eyebrow="Assignments" title="Assignment status">
      <div className="mb-6 flex flex-wrap gap-2">
        {children.map((c) => (
          <button key={c.id} onClick={() => setChildId(c.id)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${childId === c.id ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
            {c.name} ({c.classLabel})
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {items.map((a) => (
          <div key={a.id} className="flex flex-col gap-3 rounded-2xl border border-line p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs text-ink-faint">{a.subject}</p>
              <p className="mt-1 font-display text-ink">{a.title}</p>
              <p className="mt-1 text-xs text-ink-muted">Due {a.dueDate}</p>
            </div>
            <div className="flex items-center gap-3">
              {a.grade !== null && <span className="font-mono text-sm text-ink">{a.grade}/{a.maxGrade}</span>}
              <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${statusStyle[a.status]}`}>{a.status}</span>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="rounded-2xl border border-line p-5 text-sm text-ink-muted">No assignments yet.</p>}
      </div>
    </PortalPage>
  )
}
