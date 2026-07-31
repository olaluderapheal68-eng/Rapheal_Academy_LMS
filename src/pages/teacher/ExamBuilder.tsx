import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PortalPage from '@/components/PortalPage'
import { useExams, type ExamType, type Question } from '@/context/ExamContext'
import { useAuth } from '@/context/AuthContext'

const classScopes = ['SS1A', 'SS2B', 'SS3A', 'Primary 4', 'Primary 5']
const divisionScopes = ['Primary', 'Secondary', 'College']

function emptyQuestion(): Question {
  return { id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, prompt: '', options: ['', '', '', ''], correctIndex: 0 }
}

export default function TeacherExamBuilder() {
  const { addExam } = useExams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [type, setType] = useState<ExamType>('class')
  const [subject, setSubject] = useState('Mathematics')
  const [scope, setScope] = useState(classScopes[0])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [duration, setDuration] = useState(60)
  const [questions, setQuestions] = useState<Question[]>([emptyQuestion()])
  const [published, setPublished] = useState(false)

  const scopeOptions = type === 'entrance' ? divisionScopes : classScopes

  const updateQuestion = (i: number, patch: Partial<Question>) => {
    setQuestions((qs) => qs.map((q, idx) => (idx === i ? { ...q, ...patch } : q)))
  }
  const updateOption = (i: number, optIdx: number, value: string) => {
    setQuestions((qs) =>
      qs.map((q, idx) => (idx === i ? { ...q, options: q.options.map((o, oi) => (oi === optIdx ? value : o)) } : q)),
    )
  }
  const addQuestion = () => setQuestions((qs) => [...qs, emptyQuestion()])
  const removeQuestion = (i: number) => setQuestions((qs) => qs.filter((_, idx) => idx !== i))

  const canPublish =
    subject.trim() &&
    date.trim() &&
    time.trim() &&
    questions.length > 0 &&
    questions.every((q) => q.prompt.trim() && q.options.every((o) => o.trim()))

  const publish = () => {
    if (!canPublish) return
    addExam({
      type,
      subject,
      scope,
      date,
      time,
      durationMinutes: duration,
      createdBy: user?.name ?? 'Teacher',
      questions,
    })
    setPublished(true)
  }

  if (published) {
    return (
      <PortalPage roleLabel="Teacher" backTo="/teacher/exams" eyebrow="Exams" title="Exam published">
        <div className="glass max-w-lg rounded-2xl p-8 text-center">
          <p className="font-display text-xl text-ink">
            {type === 'entrance' ? `Entrance exam published for ${scope} applicants.` : `Exam scheduled for ${scope}.`}
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            {type === 'entrance'
              ? 'Prospective students applying to this division will see these exact questions on the Admissions page.'
              : 'Students in this class will see it on their Exams page.'}
          </p>
          <button onClick={() => navigate('/teacher/exams')} className="btn-primary mt-6">
            Back to exams
          </button>
        </div>
      </PortalPage>
    )
  }

  return (
    <PortalPage
      roleLabel="Teacher"
      backTo="/teacher/exams"
      eyebrow="Exams"
      title="Set a new exam"
      body="Class exams go to your students. Entrance exams go straight into the Admissions applicant flow for that division."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr,1.3fr]">
        {/* Exam meta */}
        <div className="glass h-fit space-y-4 rounded-2xl p-6">
          <div>
            <label className="mb-1 block text-xs text-ink-faint">Exam type</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setType('class'); setScope(classScopes[0]) }}
                className={`flex-1 rounded-xl border px-3 py-2.5 text-xs font-semibold ${type === 'class' ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted'}`}
              >
                Class exam
              </button>
              <button
                type="button"
                onClick={() => { setType('entrance'); setScope(divisionScopes[1]) }}
                className={`flex-1 rounded-xl border px-3 py-2.5 text-xs font-semibold ${type === 'entrance' ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted'}`}
              >
                Entrance exam
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-ink-faint">Subject</label>
            <input value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none" />
          </div>

          <div>
            <label className="mb-1 block text-xs text-ink-faint">{type === 'entrance' ? 'Division' : 'Class'}</label>
            <select value={scope} onChange={(e) => setScope(e.target.value)} className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none">
              {scopeOptions.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-ink-faint">Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none" />
            </div>
            <div>
              <label className="mb-1 block text-xs text-ink-faint">Time</label>
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none" />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-ink-faint">Duration (minutes)</label>
            <input type="number" min={5} max={180} value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none" />
          </div>

          <button onClick={publish} disabled={!canPublish} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-40">
            Publish exam
          </button>
          {!canPublish && <p className="font-mono text-[11px] text-ink-faint">Fill in every field and question to publish.</p>}
        </div>

        {/* Questions */}
        <div className="space-y-4">
          {questions.map((q, i) => (
            <div key={q.id} className="rounded-2xl border border-line p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-ink-faint">Question {i + 1}</span>
                {questions.length > 1 && (
                  <button onClick={() => removeQuestion(i)} className="text-xs text-ink-faint hover:text-ink">Remove</button>
                )}
              </div>
              <input
                value={q.prompt}
                onChange={(e) => updateQuestion(i, { prompt: e.target.value })}
                placeholder="Question text…"
                className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
              />
              <div className="mt-3 space-y-2">
                {q.options.map((opt, oi) => (
                  <div key={oi} className="flex items-center gap-3">
                    <input
                      type="radio"
                      name={`correct-${q.id}`}
                      checked={q.correctIndex === oi}
                      onChange={() => updateQuestion(i, { correctIndex: oi })}
                      className="h-4 w-4 accent-[rgb(var(--accent))]"
                    />
                    <input
                      value={opt}
                      onChange={(e) => updateOption(i, oi, e.target.value)}
                      placeholder={`Option ${oi + 1}`}
                      className="flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                    />
                  </div>
                ))}
              </div>
              <p className="mt-2 font-mono text-[11px] text-ink-faint">Select the radio button next to the correct option.</p>
            </div>
          ))}
          <button onClick={addQuestion} className="btn-ghost w-full !py-3 text-xs">+ Add another question</button>
        </div>
      </div>
    </PortalPage>
  )
}
