import { useState } from 'react'
import PortalPage from '@/components/PortalPage'
import { children, attendanceByChild } from '@/lib/children'

const dotStyle: Record<string, string> = { P: 'bg-accent', L: 'bg-accent-gold', A: 'border border-line' }

export default function ParentAttendance() {
  const [childId, setChildId] = useState(children[0].id)
  const child = children.find((c) => c.id === childId)!
  const weeks = attendanceByChild[childId]
  const flat = weeks.flat()
  const rate = Math.round((flat.filter((d) => d !== 'A').length / flat.length) * 100)
  const lateCount = flat.filter((d) => d === 'L').length
  const absentCount = flat.filter((d) => d === 'A').length

  return (
    <PortalPage
      roleLabel="Parent"
      backTo="/parent"
      eyebrow="Attendance"
      title="Daily attendance verification"
      body="Marked each day by the class teacher — you're seeing it here as soon as it's signed."
    >
      <div className="mb-6 flex flex-wrap gap-2">
        {children.map((c) => (
          <button key={c.id} onClick={() => setChildId(c.id)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${childId === c.id ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
            {c.name} ({c.classLabel})
          </button>
        ))}
      </div>

      <div className="mb-6 grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-line p-5 text-center">
          <p className="font-display text-3xl text-ink">{rate}%</p>
          <p className="mt-1 text-xs text-ink-muted">Attendance rate</p>
        </div>
        <div className="rounded-2xl border border-line p-5 text-center">
          <p className="font-display text-3xl text-ink">{lateCount}</p>
          <p className="mt-1 text-xs text-ink-muted">Days late</p>
        </div>
        <div className="rounded-2xl border border-line p-5 text-center">
          <p className="font-display text-3xl text-ink">{absentCount}</p>
          <p className="mt-1 text-xs text-ink-muted">Days absent</p>
        </div>
      </div>

      <div className="rounded-2xl border border-line p-6">
        <div className="mb-4 flex items-center gap-5 text-xs text-ink-muted">
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-accent" /> Present</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-accent-gold" /> Late</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border border-line" /> Absent</span>
        </div>
        <div className="space-y-3">
          {weeks.map((week, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="w-14 font-mono text-xs text-ink-faint">Week {i + 1}</span>
              <div className="flex gap-2">
                {week.map((d, j) => <span key={j} className={`h-6 w-6 rounded-md ${dotStyle[d]}`} title={d} />)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 font-mono text-xs text-ink-faint">{child.name} · last signed by their class teacher today, 8:12 AM</p>
    </PortalPage>
  )
}
