import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PortalPage from '@/components/PortalPage'
import { useExams, type ExamType, type Question, type QType } from '@/context/ExamContext'
import { useAuth } from '@/context/AuthContext'
import { classNames } from '@/lib/rosters'

const divisionScopes = ['Primary', 'Secondary', 'College']

function emptyQuestion(): Question {
  return { id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, qType: 'objective', prompt: '', options: ['', '', '', ''], correctIndex: 0 }
}

export default function TeacherExamBuilder() {
  const { addExam } = useExams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [type, setType] = useState<ExamType>('class')
  const [subject, setSubject] = useState('Mathematics')
  const [scope, setScope] = useState(classNames[0])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [duration, setDuration] = useState(60)
  const [questions, setQuestions] = useState<Question[]>([emptyQuestion()])
  const [published, setPublished] = useState(false)

  const scopeOptions = type === 'entrance' ? divisionScopes : classNames

  const updateQuestion = (i: number, patch: Partial<Question>) => {
    setQuestions((qs) => qs.map((q, idx) => (idx === i ? { ...q, ...patch } : q)))
  }
  const setQType = (i: number, qType: QType) => {
    updateQuestion(i, qType === 'theory' ? { qType, options: [], correctIndex: -1 } : { qType, options: ['', '', '', ''], correctIndex: 0 })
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
    questions.every((q) => q.prompt.trim() && (q.qType === 'theory' || q.options.every((o) => o.trim())))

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
      approved: false,
    })
    setPublished(true)
  }

  if (published) {
    return (
      <PortalPage roleLabel="Teacher" backTo="/teacher/exams" eyebrow="Exams" title="Sent for approval">
        <div className="glass max-w-lg rounded-2xl p-8 text-center">
          <p className="font-display text-xl text-ink">
            {type === 'entrance' ? `Entrance exam for ${scope} submitted.` : `Exam for ${scope} submitted.`}
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            It won&rsquo;t appear to {type === 'entrance' ? 'applicants' : 'students'} until an admin approves it —
            you&rsquo;ll see it as "Pending" on your Exams page until then.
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
      body="Class exams go to your students. Entrance exams go into the Admissions applicant flow. Either way, an admin has to approve it first."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr,1.3fr]">
        {/* Exam meta */}
        <div className="glass h-fit space-y-4 rounded-2xl p-6">
          <div>
            <label className="mb-1 block text-xs text-ink-faint">Exam type</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setType('class'); setScope(classNames[0]) }}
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
            Submit for admin approval
          </button>
          {!canPublish && <p className="font-mono text-[11px] text-ink-faint">Fill in every field and question first.</p>}
        </div>

        {/* Questions */}
        <div className="space-y-4">
          {questions.map((q, i) => (
            <div key={q.id} className="rounded-2xl border border-line p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-ink-faint">Question {i + 1}</span>
                <div className="flex items-center gap-2">
                  <div className="flex overflow-hidden rounded-lg border border-line">
                    <button type="button" onClick={() => setQType(i, 'objective')} className={`px-3 py-1.5 text-[11px] font-semibold ${q.qType === 'objective' ? 'bg-accent text-white' : 'text-ink-muted'}`}>Objective</button>
                    <button type="button" onClick={() => setQType(i, 'theory')} className={`px-3 py-1.5 text-[11px] font-semibold ${q.qType === 'theory' ? 'bg-accent text-white' : 'text-ink-muted'}`}>Theory</button>
                  </div>
                  {questions.length > 1 && (
                    <button onClick={() => removeQuestion(i)} className="text-xs text-ink-faint hover:text-ink">Remove</button>
                  )}
                </div>
              </div>
              <input
                value={q.prompt}
                onChange={(e) => updateQuestion(i, { prompt: e.target.value })}
                placeholder="Question text…"
                className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
              />
              {q.qType === 'objective' ? (
                <>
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
                </>
              ) : (
                <p className="mt-2 font-mono text-[11px] text-ink-faint">
                  Theory question — the student gets a free-text box. You&rsquo;ll grade it manually from Assignments-style review.
                </p>
              )}
            </div>
          ))}
          <button onClick={addQuestion} className="btn-ghost w-full !py-3 text-xs">+ Add another question</button>
        </div>
      </div>
    </PortalPage>
  )
}
