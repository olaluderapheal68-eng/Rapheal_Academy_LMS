import { useState } from 'react'
import PortalPage from '@/components/PortalPage'
import { children, scheduleByChild } from '@/lib/children'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

export default function ChildSchedule() {
  const [childId, setChildId] = useState(children[0].id)
  const child = children.find((c) => c.id === childId)!
  const periods = scheduleByChild[childId]

  return (
    <PortalPage roleLabel="Parent" backTo="/parent" eyebrow="Schedule" title="Class schedule">
      <div className="mb-6 flex flex-wrap gap-2">
        {children.map((c) => (
          <button key={c.id} onClick={() => setChildId(c.id)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${childId === c.id ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
            {c.name} ({c.classLabel})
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
      <p className="mt-4 font-mono text-xs text-ink-faint">Showing {child.name}&rsquo;s timetable · {child.classLabel}</p>
    </PortalPage>
  )
}
