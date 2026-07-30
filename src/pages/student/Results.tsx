import PortalPage from '@/components/PortalPage'

const results = [
  { subject: 'Mathematics', ca: 28, exam: 58, total: 86, grade: 'A' },
  { subject: 'English Language', ca: 24, exam: 52, total: 76, grade: 'B' },
  { subject: 'Chemistry', ca: 27, exam: 50, total: 77, grade: 'B' },
  { subject: 'Biology', ca: 30, exam: 60, total: 90, grade: 'A' },
  { subject: 'Physics', ca: 22, exam: 48, total: 70, grade: 'C' },
  { subject: 'Literature', ca: 26, exam: 55, total: 81, grade: 'A' },
]

const average = Math.round(results.reduce((s, r) => s + r.total, 0) / results.length)

const gradeColor: Record<string, string> = {
  A: 'text-accent-gold',
  B: 'text-accent',
  C: 'text-ink-muted',
}

export default function StudentResults() {
  return (
    <PortalPage
      roleLabel="Student"
      backTo="/student"
      eyebrow="Results"
      title="Term 2 report — SS 1A"
    >
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-line p-5 text-center">
          <p className="font-display text-3xl text-ink">{average}%</p>
          <p className="mt-1 text-xs text-ink-muted">Term average</p>
        </div>
        <div className="rounded-2xl border border-line p-5 text-center">
          <p className="font-display text-3xl text-ink">3rd</p>
          <p className="mt-1 text-xs text-ink-muted">Position in class</p>
        </div>
        <div className="rounded-2xl border border-line p-5 text-center">
          <p className="font-display text-3xl text-ink">32</p>
          <p className="mt-1 text-xs text-ink-muted">Students in class</p>
        </div>
        <div className="rounded-2xl border border-line p-5 text-center">
          <p className="font-display text-3xl text-ink">6</p>
          <p className="mt-1 text-xs text-ink-muted">Subjects graded</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-surface-raised">
              <th className="px-5 py-3 text-left font-mono text-xs font-medium text-ink-faint">Subject</th>
              <th className="px-5 py-3 text-right font-mono text-xs font-medium text-ink-faint">CA (30)</th>
              <th className="px-5 py-3 text-right font-mono text-xs font-medium text-ink-faint">Exam (70)</th>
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

      <div className="mt-6 rounded-2xl border border-line p-5">
        <p className="eyebrow">Form teacher's remark</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          A solid term overall. Physics needs more attention before the next CA —
          recommend the Tuesday revision class.
        </p>
      </div>
    </PortalPage>
  )
}
