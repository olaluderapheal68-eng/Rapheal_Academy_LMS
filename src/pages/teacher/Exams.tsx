import { Link } from 'react-router-dom'
import PortalPage from '@/components/PortalPage'
import { useExams } from '@/context/ExamContext'

export default function TeacherExams() {
  const { exams } = useExams()

  return (
    <PortalPage roleLabel="Teacher" backTo="/teacher" eyebrow="Exams" title="Exam administration & timetable">
      <div className="mb-6 flex justify-end">
        <Link to="/teacher/exams/create" className="btn-primary !px-5 !py-2.5 text-xs">+ Set new exam</Link>
      </div>
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {exams.map((e) => (
          <div key={e.id} className="flex flex-col gap-2 bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-ink">{e.subject} · {e.scope}</p>
              <p className="text-xs text-ink-muted">{e.date} · {e.time} · {e.durationMinutes} min · {e.questions.length} questions</p>
              <p className="mt-0.5 font-mono text-[11px] text-ink-faint">Set by {e.createdBy}</p>
            </div>
            <span className={`w-fit rounded-full border px-3 py-1 font-mono text-[11px] ${e.type === 'entrance' ? 'border-accent-gold/40 text-accent-gold' : 'border-accent/40 text-accent'}`}>
              {e.type === 'entrance' ? 'Entrance exam' : 'Class exam'}
            </span>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
