import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

interface Submission {
  student: string
  title: string
  cls: string
  status: 'Not submitted' | 'Submitted' | 'Graded'
  grade: number | null
  maxGrade: number
  feedback: string
  submissionText: string
  submittedAt: string
}

const initial: Submission[] = [
  {
    student: 'Tunde Adebayo',
    title: 'Quadratic equations worksheet',
    cls: 'SS1A',
    status: 'Submitted',
    grade: null,
    maxGrade: 20,
    feedback: '',
    submittedAt: 'Jul 29, 8:42 PM',
    submissionText:
      'Q1: x = 2 or x = -5 (factored as (x-2)(x+5)=0)\nQ2: Used the quadratic formula, x = (-3 ± √29)/4\nQ3: Completed the square, got x = 1 ± √6\nAttached working shown for all 8 questions.',
  },
  {
    student: 'Chioma Eze',
    title: 'Quadratic equations worksheet',
    cls: 'SS1A',
    status: 'Submitted',
    grade: null,
    maxGrade: 20,
    feedback: '',
    submittedAt: 'Jul 29, 6:15 PM',
    submissionText:
      'Q1: x = 2, x = -5\nQ2: x = (-3 ± √29)/4\nQ3: x = 1 ± √6\nQ4-8: full working attached as scanned pages.',
  },
  {
    student: 'Ifeoma Nwachukwu',
    title: 'Trig ratios problem set',
    cls: 'SS2B',
    status: 'Graded',
    grade: 17,
    maxGrade: 20,
    feedback: 'Solid work — double-check the sign convention in Q6.',
    submittedAt: 'Jul 26, 4:02 PM',
    submissionText: 'sin θ = opp/hyp worked through all 10 problems, minor sign error on Q6.',
  },
  {
    student: 'David Okafor',
    title: 'Trig ratios problem set',
    cls: 'SS2B',
    status: 'Not submitted',
    grade: null,
    maxGrade: 20,
    feedback: '',
    submittedAt: '',
    submissionText: '',
  },
]

const statusStyle: Record<Submission['status'], string> = {
  'Not submitted': 'border-line text-ink-muted',
  Submitted: 'border-accent/40 text-accent',
  Graded: 'border-accent-gold/40 text-accent-gold',
}

export default function TeacherAssignments() {
  const [items, setItems] = useState(initial)
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const [draftGrade, setDraftGrade] = useState('')
  const [draftFeedback, setDraftFeedback] = useState('')

  const open = (i: number) => {
    setOpenIdx(i)
    setDraftGrade(items[i].grade?.toString() ?? '')
    setDraftFeedback(items[i].feedback)
  }

  const saveGrade = (i: number) => {
    const n = Math.max(0, Math.min(items[i].maxGrade, Number(draftGrade) || 0))
    setItems((list) => list.map((a, idx) => (idx === i ? { ...a, status: 'Graded', grade: n, feedback: draftFeedback } : a)))
    setOpenIdx(null)
  }

  return (
    <PortalPage roleLabel="Teacher" backTo="/teacher" eyebrow="Assignments" title="Review submissions & grade">
      <div className="mb-6 flex justify-end">
        <button className="btn-primary !px-5 !py-2.5 text-xs">+ Create assignment</button>
      </div>

      <div className="space-y-3">
        {items.map((a, i) => (
          <div key={i} className="rounded-2xl border border-line bg-surface">
            <button
              onClick={() => (a.status === 'Not submitted' ? undefined : openIdx === i ? setOpenIdx(null) : open(i))}
              disabled={a.status === 'Not submitted'}
              className="flex w-full flex-col gap-3 px-5 py-4 text-left sm:flex-row sm:items-center sm:justify-between disabled:cursor-not-allowed"
            >
              <div>
                <p className="font-display text-ink">{a.student}</p>
                <p className="text-xs text-ink-muted">{a.title} · {a.cls}</p>
              </div>
              <div className="flex items-center gap-3">
                {a.grade !== null && <span className="font-mono text-sm text-ink">{a.grade}/{a.maxGrade}</span>}
                <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${statusStyle[a.status]}`}>{a.status}</span>
                {a.status !== 'Not submitted' && (
                  <span className="text-xs text-ink-faint">{openIdx === i ? '▲' : '▼'}</span>
                )}
              </div>
            </button>

            {openIdx === i && (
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
                <button onClick={() => saveGrade(i)} className="btn-primary mt-4 !px-5 !py-2.5 text-xs">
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
