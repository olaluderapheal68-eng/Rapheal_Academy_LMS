import { useEffect, useMemo, useState } from 'react'
import type { ExamRecord } from '@/context/ExamContext'
import { shuffleExam } from '@/lib/shuffleExam'

function formatClock(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0')
  const s = Math.floor(totalSeconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export default function ExamRunner({
  exam,
  personLabel,
  onExit,
}: {
  exam: ExamRecord
  personLabel: string
  onExit: () => void
}) {
  const [stage, setStage] = useState<'info' | 'exam' | 'result'>('info')
  const [runExam, setRunExam] = useState<ExamRecord>(exam)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [theoryAnswers, setTheoryAnswers] = useState<Record<string, string>>({})
  const [secondsLeft, setSecondsLeft] = useState(0)

  useEffect(() => {
    if (stage !== 'exam') return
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
  }, [stage])

  const start = () => {
    setRunExam(shuffleExam(exam)) // fresh order + fresh options every attempt
    setSecondsLeft(exam.durationMinutes * 60)
    setIndex(0)
    setAnswers({})
    setTheoryAnswers({})
    setStage('exam')
  }

  const objectiveQuestions = runExam.questions.filter((q) => q.qType === 'objective')
  const theoryQuestions = runExam.questions.filter((q) => q.qType === 'theory')

  const score = useMemo(() => {
    const total = objectiveQuestions.length
    const correct = objectiveQuestions.reduce((sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0), 0)
    return { correct, total, pct: total ? Math.round((correct / total) * 100) : 0 }
  }, [objectiveQuestions, answers])

  if (stage === 'info') {
    return (
      <div className="glass rounded-2xl p-8">
        <p className="eyebrow">{personLabel}</p>
        <h3 className="mt-3 font-display text-2xl text-ink">{exam.subject}</h3>
        <div className="mt-5 space-y-2 text-sm text-ink-muted">
          <p><span className="text-ink">Scheduled:</span> {exam.date} · {exam.time}</p>
          <p><span className="text-ink">Duration:</span> {exam.durationMinutes} minutes</p>
          <p><span className="text-ink">Questions:</span> {objectiveQuestions.length} objective{theoryQuestions.length ? `, ${theoryQuestions.length} theory` : ''}</p>
          <p><span className="text-ink">Set by:</span> {exam.createdBy}</p>
        </div>
        <p className="mt-5 font-mono text-[11px] text-ink-faint">
          Objective questions and answer order are reshuffled every attempt. Theory answers are reviewed by your teacher.
        </p>
        <div className="mt-6 flex gap-3">
          <button onClick={start} className="btn-primary">Start exam</button>
          <button onClick={onExit} className="btn-ghost">Not now</button>
        </div>
      </div>
    )
  }

  if (stage === 'exam') {
    const q = runExam.questions[index]
    const isLast = index === runExam.questions.length - 1
    const answeredCount = Object.keys(answers).length + Object.keys(theoryAnswers).filter((k) => theoryAnswers[k].trim()).length

    return (
      <div className="glass rounded-2xl p-8">
        <div className="mb-6 flex items-center justify-between">
          <span className="eyebrow">Question {index + 1} of {runExam.questions.length} {q.qType === 'theory' && '· Theory'}</span>
          <span className={`font-mono text-sm ${secondsLeft <= 60 ? 'text-accent-gold' : 'text-ink'}`}>
            ⏱ {formatClock(secondsLeft)}
          </span>
        </div>

        <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${((index + 1) / runExam.questions.length) * 100}%` }} />
        </div>

        <p className="font-display text-lg text-ink">{q.prompt}</p>

        {q.qType === 'theory' ? (
          <textarea
            value={theoryAnswers[q.id] ?? ''}
            onChange={(e) => setTheoryAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
            rows={6}
            placeholder="Write your answer…"
            className="mt-5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
          />
        ) : (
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
        )}

        <div className="mt-8 flex items-center justify-between">
          <button onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0} className="btn-ghost !px-5 !py-2.5 text-xs disabled:cursor-not-allowed disabled:opacity-40">
            ← Previous
          </button>
          <span className="font-mono text-[11px] text-ink-faint">{answeredCount}/{runExam.questions.length} answered</span>
          {isLast ? (
            <button onClick={() => setStage('result')} className="btn-primary !px-5 !py-2.5 text-xs">Submit exam</button>
          ) : (
            <button onClick={() => setIndex((i) => Math.min(runExam.questions.length - 1, i + 1))} className="btn-primary !px-5 !py-2.5 text-xs">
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
      <p className="eyebrow">{personLabel} · {exam.subject}</p>
      {objectiveQuestions.length > 0 && (
        <>
          <p className="mt-3 font-display text-4xl text-ink">{score.pct}%</p>
          <p className="mt-1 text-sm text-ink-muted">{score.correct} of {score.total} objective questions correct</p>
          <span className={`mt-4 inline-block rounded-full border px-4 py-1.5 font-mono text-xs ${pass ? 'border-accent/40 text-accent' : 'border-accent-gold/40 text-accent-gold'}`}>
            {pass ? 'Passed' : 'Below pass mark'}
          </span>
        </>
      )}
      {theoryQuestions.length > 0 && (
        <p className="mt-4 font-mono text-[11px] text-ink-faint">
          {theoryQuestions.length} theory answer{theoryQuestions.length > 1 ? 's' : ''} submitted for teacher review — not included in the auto-graded score.
        </p>
      )}
      <p className="mt-5 text-xs text-ink-muted">Auto-graded the moment you submitted.</p>
      <button onClick={onExit} className="btn-ghost mt-6 !px-5 !py-2.5 text-xs">Done</button>
    </div>
  )
}
