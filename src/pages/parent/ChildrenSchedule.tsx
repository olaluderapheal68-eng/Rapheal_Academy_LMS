import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const children = ['Tunde Afolabi (SS1A)', 'Amaka Afolabi (Primary 4)']
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const periods = [
  { time: '8:00 – 8:45', classes: ['Mathematics', 'English', 'Biology', 'Mathematics', 'Chemistry'] },
  { time: '8:45 – 9:30', classes: ['English', 'Mathematics', 'Chemistry', 'Physics', 'English'] },
  { time: '9:45 – 10:30', classes: ['Physics', 'Biology', 'Mathematics', 'English', 'Literature'] },
]

export default function ParentChildSchedule() {
  const [child, setChild] = useState(children[0])
  return (
    <PortalPage roleLabel="Parent" backTo="/parent" eyebrow="Child schedule" title="Weekly class schedule">
      <div className="mb-6 flex flex-wrap gap-2">
        {children.map((c) => (
          <button key={c} onClick={() => setChild(c)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${child === c ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-surface-raised">
              <th className="px-4 py-3 text-left font-mono text-xs font-medium text-ink-faint">Time</th>
              {days.map((d) => <th key={d} className="px-4 py-3 text-left font-mono text-xs font-medium text-ink-faint">{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {periods.map((p) => (
              <tr key={p.time} className="border-b border-line last:border-0">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink-faint">{p.time}</td>
                {p.classes.map((c, i) => (
                  <td key={i} className="px-4 py-3"><span className="rounded-lg bg-accent/10 px-2.5 py-1.5 text-xs font-medium text-ink">{c}</span></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalPage>
  )
}
