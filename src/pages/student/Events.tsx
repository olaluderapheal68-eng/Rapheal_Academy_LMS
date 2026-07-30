import PortalPage from '@/components/PortalPage'

const events = [
  { date: 'Aug 04', title: 'Inter-house sports day', location: 'Main sports field', tag: 'School-wide' },
  { date: 'Aug 12', title: 'SS 1 careers workshop', location: 'Assembly hall', tag: 'SS 1 only' },
  { date: 'Aug 15', title: 'Parent-teacher conferences', location: 'Assembly hall', tag: 'School-wide' },
  { date: 'Sep 02', title: 'Founders\u2019 Day celebration', location: 'Whole campus', tag: 'School-wide' },
]

export default function StudentEvents() {
  return (
    <PortalPage
      roleLabel="Student"
      backTo="/student"
      eyebrow="Events"
      title="What's coming up"
    >
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {events.map((e) => (
          <div key={e.title} className="flex items-center gap-6 bg-surface px-6 py-5">
            <span className="font-mono text-sm text-accent">{e.date}</span>
            <div className="flex-1">
              <p className="font-display text-ink">{e.title}</p>
              <p className="text-xs text-ink-muted">{e.location}</p>
            </div>
            <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-ink-muted">
              {e.tag}
            </span>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
