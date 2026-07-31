import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

type Mark = 'Present' | 'Absent' | 'Late'
const classes = ['SS1A', 'SS2B', 'SS3A']
const rosters: Record<string, string[]> = {
  SS1A: ['Tunde Adebayo', 'Chioma Eze', 'Emeka Chukwu', 'Grace Momoh', 'Yusuf Bello'],
  SS2B: ['Ifeoma Nwachukwu', 'David Okafor', 'Halima Sani', 'Peter Nnamdi'],
  SS3A: ['Amaka Obi', 'Blessing Uche', 'Segun Adeyinka'],
}

export default function TeacherAttendance() {
  const [cls, setCls] = useState('SS1A')
  const [marks, setMarks] = useState<Record<string, Mark>>({})
  const [saved, setSaved] = useState(false)

  const roster = rosters[cls]
  const set = (name: string, m: Mark) => {
    setMarks((prev) => ({ ...prev, [name]: m }))
    setSaved(false)
  }

  const save = () => setSaved(true)

  return (
    <PortalPage
      roleLabel="Teacher"
      backTo="/teacher"
      eyebrow="Attendance"
      title="Sign today's register"
      body="You, the class teacher, mark attendance here — it flows straight to the student's and parent's portals."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {classes.map((c) => (
            <button key={c} onClick={() => { setCls(c); setMarks({}); setSaved(false) }} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${cls === c ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
              {c}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-ink-faint">Jul 30, 2026</span>
      </div>

      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {roster.map((name) => (
          <div key={name} className="flex flex-col gap-3 bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-ink">{name}</p>
            <div className="flex gap-2">
              {(['Present', 'Late', 'Absent'] as Mark[]).map((m) => (
                <button
                  key={m}
                  onClick={() => set(name, m)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    marks[name] === m
                      ? m === 'Present' ? 'border-accent bg-accent text-white'
                      : m === 'Late' ? 'border-accent-gold bg-accent-gold text-void'
                      : 'border-ink-faint bg-ink-faint text-void'
                      : 'border-line text-ink-muted hover:text-ink'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button onClick={save} className="btn-primary">Save & sign register</button>
        <span className="font-mono text-xs text-ink-faint">
          {Object.keys(marks).length}/{roster.length} marked
        </span>
        {saved && <span className="font-mono text-xs text-accent">✓ Register signed — parents notified</span>}
      </div>
    </PortalPage>
  )
}
