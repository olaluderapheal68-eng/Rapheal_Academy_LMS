import { useExams, type Division, type ExamRecord } from '@/context/ExamContext'
import ExamRunner from '@/components/ExamRunner'

interface Applicant {
  name: string
  division: string
}

export default function AdmissionExamFlow({ applicant, onRestart }: { applicant: Applicant; onRestart: () => void }) {
  const { getEntranceExam } = useExams()

  const isNursery = applicant.division === 'Nursery'
  const exam: ExamRecord | undefined = isNursery ? undefined : getEntranceExam(applicant.division as Division)

  if (isNursery) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <p className="font-display text-xl text-ink">Application received, {applicant.name}</p>
        <p className="mt-2 text-sm text-ink-muted">
          Nursery applicants aren&rsquo;t written-tested. We&rsquo;ll contact you to schedule a short
          play-based observation visit instead.
        </p>
        <button onClick={onRestart} className="btn-ghost mt-6 !px-5 !py-2.5 text-xs">Start another application</button>
      </div>
    )
  }

  if (!exam) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <p className="font-display text-xl text-ink">Application received, {applicant.name}</p>
        <p className="mt-2 text-sm text-ink-muted">
          An entrance exam for {applicant.division} hasn&rsquo;t been scheduled by a subject teacher yet —
          the school office will reach out to confirm your assessment date.
        </p>
        <button onClick={onRestart} className="btn-ghost mt-6 !px-5 !py-2.5 text-xs">Start another application</button>
      </div>
    )
  }

  return <ExamRunner exam={exam} personLabel={`${applicant.name} · ${applicant.division} applicant`} onExit={onRestart} />
}
