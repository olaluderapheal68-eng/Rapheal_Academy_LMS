import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const students = [
  { name: 'Tunde Adebayo', cls: 'SS1A', avg: 82 },
  { name: 'Chioma Eze', cls: 'SS1A', avg: 91 },
  { name: 'Ifeoma Nwachukwu', cls: 'SS2B', avg: 74 },
  { name: 'David Okafor', cls: 'SS2B', avg: 68 },
  { name: 'Amaka Obi', cls: 'SS3A', avg: 88 },
  { name: 'Emeka Chukwu', cls: 'SS1A', avg: 79 },
  { name: 'Blessing Uche', cls: 'SS3A', avg: 95 },
]
const classes = ['All', 'SS1A', 'SS2B', 'SS3A']

export default function TeacherStudents() {
  const [cls, setCls] = useState('All')
  const filtered = cls === 'All' ? students : students.filter((s) => s.cls === cls)

  return (
    <PortalPage roleLabel="Teacher" backTo="/teacher" eyebrow="Students" title="Your class roster">
      <div className="mb-6 flex flex-wrap gap-2">
        {classes.map((c) => (
          <button key={c} onClick={() => setCls(c)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${cls === c ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {filtered.map((s) => (
          <div key={s.name} className="flex items-center justify-between bg-surface px-5 py-4">
            <div>
              <p className="font-display text-ink">{s.name}</p>
              <p className="text-xs text-ink-muted">{s.cls}</p>
            </div>
            <span className="font-mono text-sm text-ink-muted">{s.avg}% avg</span>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
