import PortalPage from '@/components/PortalPage'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const periods = [
  { time: '8:00 – 8:45', classes: ['SS1A · Math', 'SS2B · Math', '—', 'SS1A · Math', 'SS3A · Further Math'] },
  { time: '8:45 – 9:30', classes: ['SS2B · Math', '—', 'SS1A · Math', 'SS2B · Math', '—'] },
  { time: '9:30 – 9:45', classes: ['Break', 'Break', 'Break', 'Break', 'Break'] },
  { time: '9:45 – 10:30', classes: ['—', 'SS1A · Math', 'SS3A · Further Math', '—', 'SS2B · Math'] },
  { time: '10:30 – 11:15', classes: ['SS3A · Further Math', '—', 'SS2B · Math', 'SS3A · Further Math', 'SS1A · Math'] },
]

export default function TeacherSchedule() {
  return (
    <PortalPage roleLabel="Teacher" backTo="/teacher" eyebrow="Timetable" title="Your teaching schedule" body="Mr. Chidi Okonkwo · Mathematics Department">
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-surface-raised">
              <th className="px-4 py-3 text-left font-mono text-xs font-medium text-ink-faint">Time</th>
              {days.map((d) => (
                <th key={d} className="px-4 py-3 text-left font-mono text-xs font-medium text-ink-faint">{d}</th>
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
                    ) : c === '—' ? (
                      <span className="text-xs text-ink-faint">—</span>
                    ) : (
                      <span className="rounded-lg bg-accent/10 px-2.5 py-1.5 text-xs font-medium text-ink">{c}</span>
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
