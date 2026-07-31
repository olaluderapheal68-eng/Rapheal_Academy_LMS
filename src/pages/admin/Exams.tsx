import PortalPage from '@/components/PortalPage'

const exams = [
  { subject: 'Mathematics', cls: 'SS1A', date: 'Aug 04, 2026', status: 'Scheduled' },
  { subject: 'Further Mathematics', cls: 'SS3A', date: 'Aug 06, 2026', status: 'Scheduled' },
  { subject: 'English Language', cls: 'All Secondary', date: 'Aug 08, 2026', status: 'Scheduled' },
  { subject: 'Mathematics', cls: 'SS2B', date: 'Jun 10, 2026', status: 'Results published' },
]

export default function AdminExams() {
  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Exams" title="Exam configuration & monitoring">
      <div className="mb-6 flex justify-end">
        <button className="btn-primary !px-5 !py-2.5 text-xs">+ Configure exam</button>
      </div>
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {exams.map((e, i) => (
          <div key={i} className="flex items-center justify-between bg-surface px-5 py-4">
            <div>
              <p className="font-display text-ink">{e.subject}</p>
              <p className="text-xs text-ink-muted">{e.cls} · {e.date}</p>
            </div>
            <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${e.status === 'Results published' ? 'border-accent-gold/40 text-accent-gold' : 'border-line text-ink-muted'}`}>{e.status}</span>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
