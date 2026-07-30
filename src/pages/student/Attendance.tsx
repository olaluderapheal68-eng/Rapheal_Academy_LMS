import PortalPage from '@/components/PortalPage'

// Simple 4-week attendance grid, Mon–Fri. P = present, A = absent, L = late.
const weeks = [
  ['P', 'P', 'P', 'P', 'P'],
  ['P', 'P', 'A', 'P', 'P'],
  ['P', 'L', 'P', 'P', 'P'],
  ['P', 'P', 'P', 'P', 'P'],
  ['P', 'P', 'P', 'A', 'P'],
  ['P', 'P', 'P', 'P', 'P'],
]

const flat = weeks.flat()
const presentCount = flat.filter((d) => d === 'P').length
const lateCount = flat.filter((d) => d === 'L').length
const absentCount = flat.filter((d) => d === 'A').length
const rate = Math.round(((presentCount + lateCount) / flat.length) * 100)

const dotStyle: Record<string, string> = {
  P: 'bg-accent',
  L: 'bg-accent-gold',
  A: 'border border-line',
}

export default function StudentAttendance() {
  return (
    <PortalPage
      roleLabel="Student"
      backTo="/student"
      eyebrow="Attendance"
      title="Term 2 attendance record"
    >
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-line p-5 text-center">
          <p className="font-display text-3xl text-ink">{rate}%</p>
          <p className="mt-1 text-xs text-ink-muted">Attendance rate</p>
        </div>
        <div className="rounded-2xl border border-line p-5 text-center">
          <p className="font-display text-3xl text-ink">{presentCount}</p>
          <p className="mt-1 text-xs text-ink-muted">Days present</p>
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
                {week.map((d, j) => (
                  <span key={j} className={`h-6 w-6 rounded-md ${dotStyle[d]}`} title={d} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalPage>
  )
}
