import { useState } from 'react'
import PortalPage from '@/components/PortalPage'
import { useAssignments } from '@/context/AssignmentContext'

const studentName = 'Tunde Adebayo'

const statusStyle: Record<string, string> = {
  'Not submitted': 'border-line text-ink-muted',
  Submitted: 'border-accent/40 text-accent',
  Graded: 'border-accent-gold/40 text-accent-gold',
}

export default function StudentAssignments() {
  const { assignments, submitAssignment } = useAssignments()
  const mine = assignments.filter((a) => a.student === studentName)

  const [answering, setAnswering] = useState<string | null>(null)
  const [draft, setDraft] = useState('')

  const openAnswer = (id: string) => {
    setAnswering(id)
    setDraft('')
  }

  const submit = (id: string) => {
    if (!draft.trim()) return
    submitAssignment(id, draft)
    setAnswering(null)
  }

  return (
    <PortalPage roleLabel="Student" backTo="/student" eyebrow="Assignments" title="Track and answer your work">
      <div className="space-y-3">
        {mine.map((a) => (
          <div key={a.id} className="rounded-2xl border border-line p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs text-ink-faint">{a.subject} · set by {a.createdBy}</p>
                <p className="mt-1 font-display text-ink">{a.title}</p>
                <p className="mt-1 text-xs text-ink-muted">Due {a.dueDate}</p>
              </div>
              <div className="flex items-center gap-3">
                {a.grade !== null && <span className="font-mono text-sm text-ink">{a.grade}/{a.maxGrade}</span>}
                <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${statusStyle[a.status]}`}>{a.status}</span>
                {a.status === 'Not submitted' && (
                  <button onClick={() => openAnswer(a.id)} className="btn-primary !px-4 !py-2 text-xs">Answer</button>
                )}
              </div>
            </div>

            {a.status !== 'Not submitted' && a.submissionText && (
              <div className="mt-3 whitespace-pre-line rounded-xl border border-line bg-surface-raised p-3 text-xs text-ink-muted">
                Your answer: {a.submissionText}
              </div>
            )}
            {a.feedback && (
              <div className="mt-2 rounded-xl border border-accent-gold/30 bg-accent-gold/5 p-3 text-xs text-ink">
                Teacher feedback: {a.feedback}
              </div>
            )}

            {answering === a.id && (
              <div className="mt-4">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={5}
                  placeholder="Type your answer here…"
                  className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                />
                <div className="mt-2 flex gap-2">
                  <button onClick={() => submit(a.id)} className="btn-primary !px-4 !py-2 text-xs">Submit answer</button>
                  <button onClick={() => setAnswering(null)} className="btn-ghost !px-4 !py-2 text-xs">Cancel</button>
                </div>
              </div>
            )}
          </div>
        ))}
        {mine.length === 0 && (
          <p className="rounded-2xl border border-line p-5 text-sm text-ink-muted">No assignments yet.</p>
        )}
      </div>
    </PortalPage>
  )
}
