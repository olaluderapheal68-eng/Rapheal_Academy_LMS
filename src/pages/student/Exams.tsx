import { useState } from 'react'
import PortalPage from '@/components/PortalPage'
import ExamRunner from '@/components/ExamRunner'
import QuestionSetViewer from '@/components/QuestionSetViewer'
import { useExams, type ExamRecord } from '@/context/ExamContext'

const studentName = 'Tunde Adebayo'
const studentClass = 'SS1A'

const past = [
  { subject: 'Biology', date: 'Jun 12, 2026', score: '84 / 100' },
  { subject: 'Physics', date: 'Jun 10, 2026', score: '77 / 100' },
  { subject: 'Literature', date: 'Jun 08, 2026', score: '91 / 100' },
]

export default function StudentExams() {
  const { exams } = useExams()
  const [active, setActive] = useState<ExamRecord | null>(null)
  const [browsing, setBrowsing] = useState<string | null>(null)
  const [tab, setTab] = useState<'available' | 'browse'>('available')

  const classExams = exams.filter((e) => e.type === 'class' && e.scope === studentClass && e.approved && e.questions.length > 0)

  if (active) {
    return (
      <PortalPage roleLabel="Student" backTo="/student/exams" eyebrow="Exams" title={active.subject}>
        <ExamRunner exam={active} personLabel={`${studentName} · ${studentClass}`} onExit={() => setActive(null)} />
      </PortalPage>
    )
  }

  return (
    <PortalPage
      roleLabel="Student"
      backTo="/student"
      eyebrow="Exams"
      title="Your exams"
      body={`Showing exams scheduled for your class, ${studentClass}.`}
    >
      <div className="mb-6 flex gap-2">
        <button onClick={() => setTab('available')} className={`rounded-full border px-4 py-2 text-xs font-semibold ${tab === 'available' ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted'}`}>Available now</button>
        <button onClick={() => setTab('browse')} className={`rounded-full border px-4 py-2 text-xs font-semibold ${tab === 'browse' ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted'}`}>Past questions</button>
      </div>

      {tab === 'available' ? (
        <div className="grid gap-8 lg:grid-cols-[1.2fr,1fr]">
          <div>
            <h2 className="mb-4 font-display text-lg text-ink">Available now</h2>
            {classExams.length === 0 ? (
              <p className="rounded-2xl border border-line p-5 text-sm text-ink-muted">
                No exams have been scheduled for {studentClass} yet — check back soon.
              </p>
            ) : (
              <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
                {classExams.map((e) => (
                  <div key={e.id} className="flex items-center justify-between bg-surface px-5 py-4">
                    <div>
                      <p className="font-display text-ink">{e.subject}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{e.date} · {e.durationMinutes} min · {e.questions.length} questions</p>
                    </div>
                    <button onClick={() => setActive(e)} className="btn-primary !px-4 !py-2 text-xs">Take exam</button>
                  </div>
                ))}
              </div>
            )}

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
            <span className="eyebrow">How this works</span>
            <h3 className="mt-3 font-display text-lg text-ink">Every attempt is different</h3>
            <p className="mt-2 text-sm text-ink-muted">
              Objective questions and answer order are reshuffled each time you start an exam, and exams only show up
              here once your subject teacher has scheduled one for {studentClass} and an admin has approved it.
            </p>
          </div>
        </div>
      ) : (
        <div>
          <p className="mb-4 text-sm text-ink-muted">
            Browse the full question set for any exam scheduled for {studentClass} — no timer, nothing graded, just for revision.
          </p>
          {classExams.length === 0 ? (
            <p className="rounded-2xl border border-line p-5 text-sm text-ink-muted">Nothing to browse yet for {studentClass}.</p>
          ) : (
            <div className="space-y-3">
              {classExams.map((e) => (
                <div key={e.id} className="rounded-2xl border border-line bg-surface">
                  <button onClick={() => setBrowsing(browsing === e.id ? null : e.id)} className="flex w-full items-center justify-between px-5 py-4 text-left">
                    <div>
                      <p className="font-display text-ink">{e.subject}</p>
                      <p className="text-xs text-ink-muted">{e.date} · {e.questions.length} questions</p>
                    </div>
                    <span className="text-xs text-ink-faint">{browsing === e.id ? '▲' : '▼'}</span>
                  </button>
                  {browsing === e.id && (
                    <div className="border-t border-line px-5 py-4">
                      <QuestionSetViewer questions={e.questions} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </PortalPage>
  )
}
