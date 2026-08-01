import { useState, type FormEvent } from 'react'
import PortalPage from '@/components/PortalPage'
import QuestionSetViewer from '@/components/QuestionSetViewer'
import { useExams, type ExamType } from '@/context/ExamContext'
import { classNames } from '@/lib/rosters'

const divisionScopes = ['Primary', 'Secondary', 'College']

export default function AdminExams() {
  const { exams, addExam, deleteExam, approveExam } = useExams()
  const [openId, setOpenId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [type, setType] = useState<ExamType>('class')
  const [subject, setSubject] = useState('')
  const [scope, setScope] = useState(classNames[0])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [duration, setDuration] = useState(60)

  const scopeOptions = type === 'entrance' ? divisionScopes : classNames

  const configure = (e: FormEvent) => {
    e.preventDefault()
    if (!subject.trim() || !date.trim() || !time.trim()) return
    addExam({
      type,
      subject,
      scope,
      date,
      time,
      durationMinutes: duration,
      createdBy: 'Admin office',
      questions: [],
      approved: false,
    })
    setSubject('')
    setDate('')
    setTime('')
    setShowForm(false)
  }

  const pendingCount = exams.filter((e) => !e.approved).length

  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Exams" title="Exam configuration & approval">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        {pendingCount > 0 && (
          <p className="font-mono text-xs text-accent-gold">{pendingCount} exam{pendingCount > 1 ? 's' : ''} waiting on your approval</p>
        )}
        <button onClick={() => setShowForm((v) => !v)} className="btn-primary ml-auto !px-5 !py-2.5 text-xs">
          {showForm ? 'Cancel' : '+ Configure exam'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={configure} className="mb-6 grid gap-3 rounded-2xl border border-line p-5 sm:grid-cols-2">
          <div className="flex gap-2 sm:col-span-2">
            <button type="button" onClick={() => { setType('class'); setScope(classNames[0]) }} className={`flex-1 rounded-xl border px-3 py-2.5 text-xs font-semibold ${type === 'class' ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted'}`}>Class exam</button>
            <button type="button" onClick={() => { setType('entrance'); setScope(divisionScopes[1]) }} className={`flex-1 rounded-xl border px-3 py-2.5 text-xs font-semibold ${type === 'entrance' ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted'}`}>Entrance exam</button>
          </div>
          <input required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
          <select value={scope} onChange={(e) => setScope(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none">
            {scopeOptions.map((s) => <option key={s}>{s}</option>)}
          </select>
          <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none" />
          <input required type="time" value={time} onChange={(e) => setTime(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none" />
          <div>
            <label className="mb-1 block text-xs text-ink-faint">Duration (minutes)</label>
            <input type="number" min={5} max={180} value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none" />
          </div>
          <button type="submit" className="btn-primary !px-5 !py-2.5 text-xs sm:col-span-2">Schedule exam</button>
          <p className="font-mono text-[11px] text-ink-faint sm:col-span-2">
            This schedules the slot. The subject teacher still needs to add the questions before it can be approved.
          </p>
        </form>
      )}

      <div className="space-y-3">
        {exams.map((e) => (
          <div key={e.id} className="rounded-2xl border border-line bg-surface">
            <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <button onClick={() => setOpenId(openId === e.id ? null : e.id)} className="flex-1 text-left">
                <p className="font-display text-ink">{e.subject} · {e.scope}</p>
                <p className="text-xs text-ink-muted">{e.date} · {e.time} · {e.durationMinutes} min · {e.questions.length} questions set</p>
              </button>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`w-fit rounded-full border px-3 py-1 font-mono text-[11px] ${e.type === 'entrance' ? 'border-accent-gold/40 text-accent-gold' : 'border-accent/40 text-accent'}`}>
                  {e.type === 'entrance' ? 'Entrance exam' : 'Class exam'}
                </span>
                <span className={`w-fit rounded-full border px-3 py-1 font-mono text-[11px] ${e.approved ? 'border-accent/40 text-accent' : 'border-line text-ink-faint'}`}>
                  {e.approved ? 'Approved' : 'Pending'}
                </span>
                {!e.approved && (
                  <button
                    onClick={() => approveExam(e.id)}
                    disabled={e.questions.length === 0}
                    title={e.questions.length === 0 ? 'No questions set yet' : ''}
                    className="btn-primary !px-3 !py-1.5 text-[11px] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Approve
                  </button>
                )}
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
