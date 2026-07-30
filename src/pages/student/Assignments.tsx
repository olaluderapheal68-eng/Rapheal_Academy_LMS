import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

type Status = 'Pending' | 'Submitted' | 'Graded'

const initial: { subject: string; title: string; due: string; status: Status; grade?: string }[] = [
  { subject: 'Mathematics', title: 'Quadratic equations worksheet', due: 'Aug 02, 2026', status: 'Pending' },
  { subject: 'English Language', title: 'Comprehension passage 4', due: 'Aug 03, 2026', status: 'Pending' },
  { subject: 'Chemistry', title: 'Lab report — titration', due: 'Jul 29, 2026', status: 'Submitted' },
  { subject: 'Biology', title: 'Cell structure diagram', due: 'Jul 20, 2026', status: 'Graded', grade: '18 / 20' },
  { subject: 'Literature', title: 'Character analysis essay', due: 'Jul 15, 2026', status: 'Graded', grade: '27 / 30' },
]

const statusStyle: Record<Status, string> = {
  Pending: 'border-line text-ink-muted',
  Submitted: 'border-accent/40 text-accent',
  Graded: 'border-accent-gold/40 text-accent-gold',
}

export default function StudentAssignments() {
  const [items, setItems] = useState(initial)

  const submit = (title: string) => {
    setItems((list) => list.map((a) => (a.title === title ? { ...a, status: 'Submitted' } : a)))
  }

  return (
    <PortalPage
      roleLabel="Student"
      backTo="/student"
      eyebrow="Assignments"
      title="Track and submit your work"
    >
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
              <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${statusStyle[a.status]}`}>
                {a.status}
              </span>
              {a.status === 'Pending' && (
                <button onClick={() => submit(a.title)} className="btn-primary !px-4 !py-2 text-xs">
                  Submit work
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
