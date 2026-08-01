import { useState } from 'react'
import { Link } from 'react-router-dom'
import PortalPage from '@/components/PortalPage'
import QuestionSetViewer from '@/components/QuestionSetViewer'
import { useExams } from '@/context/ExamContext'

export default function TeacherExams() {
  const { exams, deleteExam } = useExams()
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <PortalPage roleLabel="Teacher" backTo="/teacher" eyebrow="Exams" title="Exam administration & timetable">
      <div className="mb-6 flex justify-end">
        <Link to="/teacher/exams/create" className="btn-primary !px-5 !py-2.5 text-xs">+ Set new exam</Link>
      </div>
      <div className="space-y-3">
        {exams.map((e) => (
          <div key={e.id} className="rounded-2xl border border-line bg-surface">
            <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <button onClick={() => setOpenId(openId === e.id ? null : e.id)} className="flex-1 text-left">
                <p className="font-display text-ink">{e.subject} · {e.scope}</p>
                <p className="text-xs text-ink-muted">{e.date} · {e.time} · {e.durationMinutes} min · {e.questions.length} questions</p>
                <p className="mt-0.5 font-mono text-[11px] text-ink-faint">Set by {e.createdBy}</p>
              </button>
              <div className="flex items-center gap-2">
                <span className={`w-fit rounded-full border px-3 py-1 font-mono text-[11px] ${e.type === 'entrance' ? 'border-accent-gold/40 text-accent-gold' : 'border-accent/40 text-accent'}`}>
                  {e.type === 'entrance' ? 'Entrance exam' : 'Class exam'}
                </span>
                <span className={`w-fit rounded-full border px-3 py-1 font-mono text-[11px] ${e.approved ? 'border-accent/40 text-accent' : 'border-line text-ink-faint'}`}>
                  {e.approved ? 'Approved' : 'Pending approval'}
                </span>
                <button onClick={() => setOpenId(openId === e.id ? null : e.id)} className="text-xs text-ink-faint hover:text-ink">
                  {openId === e.id ? '▲' : '▼'}
                </button>
                <button onClick={() => deleteExam(e.id)} className="text-xs text-ink-faint hover:text-accent-gold">Delete</button>
              </div>
            </div>
            {openId === e.id && (
              <div className="border-t border-line px-5 py-4">
                <QuestionSetViewer questions={e.questions} />
              </div>
            )}
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
