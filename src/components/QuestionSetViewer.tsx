import type { Question } from '@/context/ExamContext'

export default function QuestionSetViewer({ questions }: { questions: Question[] }) {
  if (questions.length === 0) {
    return <p className="px-1 py-3 font-mono text-[11px] text-ink-faint">No questions set yet.</p>
  }
  return (
    <div className="space-y-3">
      {questions.map((q, i) => (
        <div key={q.id} className="rounded-xl border border-line bg-surface-raised p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] text-ink-faint">Q{i + 1}</span>
            <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${q.qType === 'theory' ? 'border-accent-gold/40 text-accent-gold' : 'border-accent/40 text-accent'}`}>
              {q.qType === 'theory' ? 'Theory' : 'Objective'}
            </span>
          </div>
          <p className="text-sm text-ink">{q.prompt}</p>
          {q.qType === 'objective' && (
            <div className="mt-2 space-y-1">
              {q.options.map((opt, oi) => (
                <p key={oi} className={`text-xs ${oi === q.correctIndex ? 'font-semibold text-accent' : 'text-ink-muted'}`}>
                  {oi === q.correctIndex ? '✓ ' : '· '}{opt}
                </p>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
