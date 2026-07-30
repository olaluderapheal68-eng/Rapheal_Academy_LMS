import PortalPage from '@/components/PortalPage'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const periods = [
  { time: '8:00 – 8:45', classes: ['Mathematics', 'English', 'Biology', 'Mathematics', 'Chemistry'] },
  { time: '8:45 – 9:30', classes: ['English', 'Mathematics', 'Chemistry', 'Physics', 'English'] },
  { time: '9:30 – 9:45', classes: ['Break', 'Break', 'Break', 'Break', 'Break'] },
  { time: '9:45 – 10:30', classes: ['Physics', 'Biology', 'Mathematics', 'English', 'Literature'] },
  { time: '10:30 – 11:15', classes: ['Chemistry', 'Physics', 'Literature', 'Biology', 'Mathematics'] },
  { time: '11:15 – 12:00', classes: ['Games/PE', 'Literature', 'Government', 'Chemistry', 'Games/PE'] },
]

export default function StudentSchedule() {
  return (
    <PortalPage
      roleLabel="Student"
      backTo="/student"
      eyebrow="Schedule"
      title="Your weekly timetable"
      body="SS 1A · Term 2, Week 6"
    >
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-surface-raised">
              <th className="px-4 py-3 text-left font-mono text-xs font-medium text-ink-faint">Time</th>
              {days.map((d) => (
                <th key={d} className="px-4 py-3 text-left font-mono text-xs font-medium text-ink-faint">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {periods.map((p) => (
              <tr key={p.time} className="border-b border-line last:border-0">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink-faint">{p.time}</td>
                {p.classes.map((c, i) => (
                  <td key={i} className="px-4 py-3">
                    {c === 'Break' ? (
                      <span className="text-xs text-ink-faint">Break</span>
                    ) : (
                      <span className="rounded-lg bg-accent/10 px-2.5 py-1.5 text-xs font-medium text-ink">
                        {c}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalPage>
  )
}
