import { useState } from 'react'
import PortalPage from '@/components/PortalPage'
import { usePersistentState } from '@/lib/usePersistentState'
import { rosters, classNames } from '@/lib/rosters'
import { useMessages, PERSONAS } from '@/context/MessageContext'

type Tool = 'message' | 'roster' | 'seating' | 'note' | null

interface BehaviourNote { id: string; student: string; cls: string; type: 'Positive' | 'Corrective'; note: string; date: string }

export default function TeacherClassTools() {
  const [cls, setCls] = useState(classNames[0])
  const [openTool, setOpenTool] = useState<Tool>(null)
  const roster = rosters[cls]
  const { send } = useMessages()

  // Message my class
  const [announcement, setAnnouncement] = useState('')
  const [sent, setSent] = useState(false)
  const sendAnnouncement = () => {
    if (!announcement.trim()) return
    send(PERSONAS.teacher, PERSONAS.student, `[Class ${cls} announcement] ${announcement}`)
    setAnnouncement('')
    setSent(true)
    setTimeout(() => setSent(false), 2500)
  }

  // Seating chart
  const [seats, setSeats] = usePersistentState<Record<string, (string | null)[]>>('rapheal_seating_v1', {})
  const chart = seats[cls] ?? Array(Math.max(roster.length, 12)).fill(null)
  const assignSeat = (i: number, student: string | null) => {
    setSeats((prev) => {
      const current = [...(prev[cls] ?? Array(Math.max(roster.length, 12)).fill(null))]
      current[i] = student
      return { ...prev, [cls]: current }
    })
  }

  // Behaviour notes
  const [notes, setNotes] = usePersistentState<BehaviourNote[]>('rapheal_behaviour_notes_v1', [])
  const [noteStudent, setNoteStudent] = useState(roster[0])
  const [noteType, setNoteType] = useState<'Positive' | 'Corrective'>('Positive')
  const [noteText, setNoteText] = useState('')
  const addNote = () => {
    if (!noteText.trim()) return
    setNotes((prev) => [{ id: `note-${Date.now()}`, student: noteStudent, cls, type: noteType, note: noteText, date: 'Today' }, ...prev])
    setNoteText('')
  }
  const removeNote = (id: string) => setNotes((prev) => prev.filter((n) => n.id !== id))
  const classNotes = notes.filter((n) => n.cls === cls)

  const downloadRoster = () => {
    const csv = ['Student Name,Class', ...roster.map((s) => `${s},${cls}`)].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${cls.replace(/\s+/g, '_')}_roster.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const tools = [
    { id: 'message' as const, title: 'Message my class', body: 'Send an announcement to your class — it lands in the student\u2019s inbox.' },
    { id: 'roster' as const, title: 'Download roster', body: 'Export the current class list as a CSV file.' },
    { id: 'seating' as const, title: 'Seating chart', body: 'Assign students to seats for a selected class.' },
    { id: 'note' as const, title: 'Behaviour note', body: 'Log a quick positive or corrective note tied to a student.' },
  ]

  return (
    <PortalPage roleLabel="Teacher" backTo="/teacher" eyebrow="Class tools" title="Own-class actions" body="These tools only ever apply to classes you're assigned to teach.">
      <div className="mb-6 flex flex-wrap gap-2">
        {classNames.map((c) => (
          <button key={c} onClick={() => setCls(c)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${cls === c ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {tools.map((t) => (
          <button
            key={t.id}
            onClick={() => setOpenTool(openTool === t.id ? null : t.id)}
            className={`glass rounded-2xl p-6 text-left transition-all hover:-translate-y-1 hover:border-accent/40 ${openTool === t.id ? 'border-accent/50' : ''}`}
          >
            <h3 className="font-display text-lg text-ink">{t.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t.body}</p>
          </button>
        ))}
      </div>

      {openTool === 'message' && (
        <div className="mt-6 rounded-2xl border border-line p-6">
          <p className="mb-3 font-display text-ink">Message {cls}</p>
          <textarea value={announcement} onChange={(e) => setAnnouncement(e.target.value)} rows={3} placeholder="Write your announcement…" className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
          <button onClick={sendAnnouncement} className="btn-primary mt-3 !px-5 !py-2.5 text-xs">Send to class</button>
          {sent && <p className="mt-2 font-mono text-xs text-accent">✓ Sent — check the class inbox in Messages.</p>}
        </div>
      )}

      {openTool === 'roster' && (
        <div className="mt-6 rounded-2xl border border-line p-6">
          <p className="mb-3 font-display text-ink">{cls} roster ({roster.length} students)</p>
          <ul className="mb-4 space-y-1 text-sm text-ink-muted">
            {roster.map((s) => <li key={s}>· {s}</li>)}
          </ul>
          <button onClick={downloadRoster} className="btn-primary !px-5 !py-2.5 text-xs">Download CSV</button>
        </div>
      )}

      {openTool === 'seating' && (
        <div className="mt-6 rounded-2xl border border-line p-6">
          <p className="mb-3 font-display text-ink">{cls} seating chart</p>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {chart.map((occupant, i) => (
              <select
                key={i}
                value={occupant ?? ''}
                onChange={(e) => assignSeat(i, e.target.value || null)}
                className="rounded-lg border border-line bg-surface px-1 py-2 text-center text-[11px] text-ink focus:outline-none"
              >
                <option value="">Seat {i + 1}</option>
                {roster.map((s) => <option key={s} value={s}>{s.split(' ')[0]}</option>)}
              </select>
            ))}
          </div>
        </div>
      )}

      {openTool === 'note' && (
        <div className="mt-6 rounded-2xl border border-line p-6">
          <p className="mb-3 font-display text-ink">Log a behaviour note</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <select value={noteStudent} onChange={(e) => setNoteStudent(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none">
              {roster.map((s) => <option key={s}>{s}</option>)}
            </select>
            <div className="flex gap-2">
              <button onClick={() => setNoteType('Positive')} className={`flex-1 rounded-xl border px-3 py-2.5 text-xs font-semibold ${noteType === 'Positive' ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted'}`}>Positive</button>
              <button onClick={() => setNoteType('Corrective')} className={`flex-1 rounded-xl border px-3 py-2.5 text-xs font-semibold ${noteType === 'Corrective' ? 'border-accent-gold bg-accent-gold text-void' : 'border-line text-ink-muted'}`}>Corrective</button>
            </div>
          </div>
          <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} rows={2} placeholder="Note…" className="mt-3 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
          <button onClick={addNote} className="btn-primary mt-3 !px-5 !py-2.5 text-xs">Save note</button>

          {classNotes.length > 0 && (
            <div className="mt-5 space-y-2">
              {classNotes.map((n) => (
                <div key={n.id} className="flex items-center justify-between rounded-xl border border-line px-4 py-3">
                  <div>
                    <p className="text-sm text-ink">{n.student} · <span className={n.type === 'Positive' ? 'text-accent' : 'text-accent-gold'}>{n.type}</span></p>
                    <p className="text-xs text-ink-muted">{n.note}</p>
                  </div>
                  <button onClick={() => removeNote(n.id)} className="text-xs text-ink-faint hover:text-accent-gold">Delete</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </PortalPage>
  )
}
