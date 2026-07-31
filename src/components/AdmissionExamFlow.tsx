import { useEffect, useMemo, useState } from 'react'
import { useExams, type Division, type ExamRecord } from '@/context/ExamContext'

interface Applicant {
  name: string
  division: string
}

function formatClock(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0')
  const s = Math.floor(totalSeconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export default function AdmissionExamFlow({ applicant, onRestart }: { applicant: Applicant; onRestart: () => void }) {
  const { getEntranceExam } = useExams()
  const [stage, setStage] = useState<'info' | 'exam' | 'result'>('info')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [secondsLeft, setSecondsLeft] = useState(0)

  const isNursery = applicant.division === 'Nursery'
  const exam: ExamRecord | undefined = isNursery ? undefined : getEntranceExam(applicant.division as Division)

  useEffect(() => {
    if (stage !== 'exam' || !exam) return
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id)
          setStage('result')
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [stage, exam])

  const startExam = () => {
    if (!exam) return
    setSecondsLeft(exam.durationMinutes * 60)
    setIndex(0)
    setAnswers({})
    setStage('exam')
  }

  const score = useMemo(() => {
    if (!exam) return { correct: 0, total: 0, pct: 0 }
    const total = exam.questions.length
    const correct = exam.questions.reduce((sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0), 0)
    return { correct, total, pct: total ? Math.round((correct / total) * 100) : 0 }
  }, [exam, answers])

  // Nursery — no written exam, just the observation note.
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

  if (stage === 'info') {
    return (
      <div className="glass rounded-2xl p-8">
        <p className="eyebrow">Application received, {applicant.name}</p>
        <h3 className="mt-3 font-display text-2xl text-ink">Your entrance exam is scheduled</h3>
        <div className="mt-5 space-y-2 text-sm text-ink-muted">
          <p><span className="text-ink">Subject:</span> {exam.subject}</p>
          <p><span className="text-ink">Division:</span> {exam.scope}</p>
          <p><span className="text-ink">Date & time:</span> {exam.date} · {exam.time}</p>
          <p><span className="text-ink">Duration:</span> {exam.durationMinutes} minutes</p>
          <p><span className="text-ink">Set by:</span> {exam.createdBy}</p>
        </div>
        <p className="mt-5 font-mono text-[11px] text-ink-faint">
          On the real exam date you&rsquo;ll get a link by email. For this demo, you can start it right now.
        </p>
        <button onClick={startExam} className="btn-primary mt-6">Start exam now (demo)</button>
      </div>
    )
  }

  if (stage === 'exam') {
    const q = exam.questions[index]
    const isLast = index === exam.questions.length - 1
    const answeredCount = Object.keys(answers).length

    return (
      <div className="glass rounded-2xl p-8">
        <div className="mb-6 flex items-center justify-between">
          <span className="eyebrow">Question {index + 1} of {exam.questions.length}</span>
          <span className={`font-mono text-sm ${secondsLeft <= 60 ? 'text-accent-gold' : 'text-ink'}`}>
            ⏱ {formatClock(secondsLeft)}
          </span>
        </div>

        <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${((index + 1) / exam.questions.length) * 100}%` }} />
        </div>

        <p className="font-display text-lg text-ink">{q.prompt}</p>
        <div className="mt-5 space-y-2">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
              className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                answers[q.id] === i ? 'border-accent bg-accent/10 text-ink' : 'border-line text-ink-muted hover:text-ink'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between">
          <button onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0} className="btn-ghost !px-5 !py-2.5 text-xs disabled:cursor-not-allowed disabled:opacity-40">
            ← Previous
          </button>
          <span className="font-mono text-[11px] text-ink-faint">{answeredCount}/{exam.questions.length} answered</span>
          {isLast ? (
            <button onClick={() => setStage('result')} className="btn-primary !px-5 !py-2.5 text-xs">Submit exam</button>
          ) : (
            <button onClick={() => setIndex((i) => Math.min(exam.questions.length - 1, i + 1))} className="btn-primary !px-5 !py-2.5 text-xs">
              Next →
            </button>
          )}
        </div>

        <button onClick={() => setStage('result')} className="mt-4 w-full text-center font-mono text-[11px] text-ink-faint hover:text-ink">
          Submit now instead
        </button>
      </div>
    )
  }

  // stage === 'result'
  const pass = score.pct >= 50
  return (
    <div className="glass rounded-2xl p-8 text-center">
      <p className="eyebrow">{applicant.name} · {exam.subject}</p>
      <p className="mt-3 font-display text-4xl text-ink">{score.pct}%</p>
      <p className="mt-1 text-sm text-ink-muted">{score.correct} of {score.total} correct</p>
      <span className={`mt-4 inline-block rounded-full border px-4 py-1.5 font-mono text-xs ${pass ? 'border-accent/40 text-accent' : 'border-accent-gold/40 text-accent-gold'}`}>
        {pass ? 'Passed — proceeds to interview' : 'Below pass mark — office will follow up'}
      </span>
      <p className="mt-5 text-xs text-ink-muted">
        Auto-graded the moment you submitted. A copy of this result has been sent to the school office.
      </p>
      <button onClick={onRestart} className="btn-ghost mt-6 !px-5 !py-2.5 text-xs">Start another application</button>
    </div>
  )
}
