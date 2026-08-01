import { useState, type FormEvent } from 'react'
import PortalPage from '@/components/PortalPage'
import { useAssignments } from '@/context/AssignmentContext'
import { classNames } from '@/lib/rosters'

const statusStyle: Record<string, string> = {
  'Not submitted': 'border-line text-ink-muted',
  Submitted: 'border-accent/40 text-accent',
  Graded: 'border-accent-gold/40 text-accent-gold',
}

export default function TeacherAssignments() {
  const { assignments, createAssignment, gradeAssignment, deleteAssignment } = useAssignments()
  const [openIdx, setOpenIdx] = useState<string | null>(null)
  const [draftGrade, setDraftGrade] = useState('')
  const [draftFeedback, setDraftFeedback] = useState('')

  const [showCreate, setShowCreate] = useState(false)
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('Mathematics')
  const [cls, setCls] = useState(classNames[0])
  const [due, setDue] = useState('')
  const [maxGrade, setMaxGrade] = useState(20)
  const [justCreated, setJustCreated] = useState<{ title: string; cls: string; count: number } | null>(null)

  const open = (a: (typeof assignments)[number]) => {
    setOpenIdx(a.id)
    setDraftGrade(a.grade?.toString() ?? '')
    setDraftFeedback(a.feedback)
  }

  const saveGrade = (id: string, maxGrade: number) => {
    const n = Math.max(0, Math.min(maxGrade, Number(draftGrade) || 0))
    gradeAssignment(id, n, draftFeedback)
    setOpenIdx(null)
  }

  const submitCreate = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !due.trim()) return
    createAssignment({ title, subject, cls, dueDate: due, maxGrade, createdBy: 'Mr. Chidi Okonkwo' })
    setJustCreated({ title, cls, count: assignments.filter((a) => a.cls === cls).length || 1 })
    setTitle('')
    setDue('')
    setShowCreate(false)
  }

  return (
    <PortalPage roleLabel="Teacher" backTo="/teacher" eyebrow="Assignments" title="Review submissions &amp; grade">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        {justCreated && (
          <p className="font-mono text-xs text-accent">✓ "{justCreated.title}" assigned to {justCreated.cls}</p>
        )}
        <button onClick={() => setShowCreate((v) => !v)} className="btn-primary ml-auto !px-5 !py-2.5 text-xs">
          {showCreate ? 'Cancel' : '+ Create assignment'}
        </button>
      </div>

      {showCreate && (
        <form onSubmit={submitCreate} className="mb-8 grid gap-3 rounded-2xl border border-line p-5 sm:grid-cols-2">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Assignment title…"
            className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none sm:col-span-2"
          />
          <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
          <select value={cls} onChange={(e) => setCls(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none">
            {classNames.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input required type="date" value={due} onChange={(e) => setDue(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none" />
          <div>
            <label className="mb-1 block text-xs text-ink-faint">Max score</label>
            <input type="number" min={1} max={100} value={maxGrade} onChange={(e) => setMaxGrade(Number(e.target.value))} className="w-28 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none" />
          </div>
          <button type="submit" className="btn-primary !px-5 !py-2.5 text-xs sm:col-span-2">
            Assign to all students in {cls}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {assignments.map((a) => (
          <div key={a.id} className="rounded-2xl border border-line bg-surface">
            <div className="flex items-center gap-2 px-5 pt-3">
              <button onClick={() => deleteAssignment(a.id)} className="ml-auto text-[11px] text-ink-faint hover:text-accent-gold">Delete</button>
            </div>
            <button
              onClick={() => (a.status === 'Not submitted' ? undefined : openIdx === a.id ? setOpenIdx(null) : open(a))}
              disabled={a.status === 'Not submitted'}
              className="flex w-full flex-col gap-3 px-5 pb-4 pt-1 text-left sm:flex-row sm:items-center sm:justify-between disabled:cursor-not-allowed"
            >
              <div>
                <p className="font-display text-ink">{a.student}</p>
                <p className="text-xs text-ink-muted">{a.title} · {a.cls}</p>
              </div>
              <div className="flex items-center gap-3">
                {a.grade !== null && <span className="font-mono text-sm text-ink">{a.grade}/{a.maxGrade}</span>}
                <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${statusStyle[a.status]}`}>{a.status}</span>
                {a.status !== 'Not submitted' && (
                  <span className="text-xs text-ink-faint">{openIdx === a.id ? '▲' : '▼'}</span>
                )}
              </div>
            </button>

            {openIdx === a.id && (
              <div className="border-t border-line px-5 py-4">
                <p className="font-mono text-[11px] text-ink-faint">Submitted {a.submittedAt}</p>
                <div className="mt-2 whitespace-pre-line rounded-xl border border-line bg-surface-raised p-4 text-sm text-ink-muted">
                  {a.submissionText}
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-[120px,1fr]">
                  <div>
                    <label className="mb-1 block text-xs text-ink-faint">Score (/{a.maxGrade})</label>
                    <input
                      type="number"
                      min={0}
                      max={a.maxGrade}
                      value={draftGrade}
                      onChange={(e) => setDraftGrade(e.target.value)}
                      className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-ink-faint">Feedback</label>
                    <input
                      value={draftFeedback}
                      onChange={(e) => setDraftFeedback(e.target.value)}
                      placeholder="A note for the student…"
                      className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                    />
                  </div>
                </div>
                <button onClick={() => saveGrade(a.id, a.maxGrade)} className="btn-primary mt-4 !px-5 !py-2.5 text-xs">
                  Save grade
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
