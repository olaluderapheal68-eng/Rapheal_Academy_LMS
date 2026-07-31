import PortalPage from '@/components/PortalPage'

const rows = [
  { cls: 'SS1A', subject: 'Mathematics', assigned: 32, submitted: 28, graded: 20 },
  { cls: 'SS2B', subject: 'Chemistry', assigned: 29, submitted: 25, graded: 25 },
  { cls: 'SS3A', subject: 'Further Mathematics', assigned: 24, submitted: 18, graded: 10 },
]

export default function AdminAssignments() {
  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Assignments" title="School-wide assignment tracker">
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-surface-raised">
              <th className="px-5 py-3 text-left font-mono text-xs font-medium text-ink-faint">Class</th>
              <th className="px-5 py-3 text-left font-mono text-xs font-medium text-ink-faint">Subject</th>
              <th className="px-5 py-3 text-right font-mono text-xs font-medium text-ink-faint">Assigned</th>
              <th className="px-5 py-3 text-right font-mono text-xs font-medium text-ink-faint">Submitted</th>
              <th className="px-5 py-3 text-right font-mono text-xs font-medium text-ink-faint">Graded</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-line last:border-0">
                <td className="px-5 py-3 font-display text-ink">{r.cls}</td>
                <td className="px-5 py-3 text-ink-muted">{r.subject}</td>
                <td className="px-5 py-3 text-right font-mono text-ink-muted">{r.assigned}</td>
                <td className="px-5 py-3 text-right font-mono text-ink-muted">{r.submitted}</td>
                <td className="px-5 py-3 text-right font-mono text-ink">{r.graded}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalPage>
  )
}
