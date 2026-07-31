import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const children = ['Tunde Adebayo (SS1A)', 'Ngozi Adebayo (Primary 4)']
const results = [
  { subject: 'Mathematics', ca: 28, exam: 58, total: 86, grade: 'A' },
  { subject: 'English Language', ca: 24, exam: 52, total: 76, grade: 'B' },
  { subject: 'Chemistry', ca: 27, exam: 50, total: 77, grade: 'B' },
  { subject: 'Biology', ca: 30, exam: 60, total: 90, grade: 'A' },
]
const average = Math.round(results.reduce((s, r) => s + r.total, 0) / results.length)
const gradeColor: Record<string, string> = { A: 'text-accent-gold', B: 'text-accent', C: 'text-ink-muted' }

export default function ParentResults() {
  const [child, setChild] = useState(children[0])
  return (
    <PortalPage roleLabel="Parent" backTo="/parent" eyebrow="Results" title="Term 2 report">
      <div className="mb-6 flex flex-wrap gap-2">
        {children.map((c) => (
          <button key={c} onClick={() => setChild(c)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${child === c ? 'border-accent bg-accent text-white' : 'border-line text-ink-muted hover:text-ink'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="mb-6 rounded-2xl border border-line p-5 text-center sm:w-48">
        <p className="font-display text-3xl text-ink">{average}%</p>
        <p className="mt-1 text-xs text-ink-muted">Term average</p>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-surface-raised">
              <th className="px-5 py-3 text-left font-mono text-xs font-medium text-ink-faint">Subject</th>
              <th className="px-5 py-3 text-right font-mono text-xs font-medium text-ink-faint">CA</th>
              <th className="px-5 py-3 text-right font-mono text-xs font-medium text-ink-faint">Exam</th>
              <th className="px-5 py-3 text-right font-mono text-xs font-medium text-ink-faint">Total</th>
              <th className="px-5 py-3 text-right font-mono text-xs font-medium text-ink-faint">Grade</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.subject} className="border-b border-line last:border-0">
                <td className="px-5 py-3 font-display text-ink">{r.subject}</td>
                <td className="px-5 py-3 text-right font-mono text-ink-muted">{r.ca}</td>
                <td className="px-5 py-3 text-right font-mono text-ink-muted">{r.exam}</td>
                <td className="px-5 py-3 text-right font-mono text-ink">{r.total}</td>
                <td className={`px-5 py-3 text-right font-mono font-semibold ${gradeColor[r.grade]}`}>{r.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalPage>
  )
}
