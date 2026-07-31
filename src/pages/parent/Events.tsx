import PortalPage from '@/components/PortalPage'

const events = [
  { date: 'Aug 04', title: 'Inter-house sports day', location: 'Main sports field' },
  { date: 'Aug 15', title: 'Parent-teacher conferences', location: 'Assembly hall', highlight: true },
  { date: 'Sep 02', title: 'Founders\u2019 Day celebration', location: 'Whole campus' },
]

export default function ParentEvents() {
  return (
    <PortalPage roleLabel="Parent" backTo="/parent" eyebrow="Events" title="Event & activity calendar">
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {events.map((e) => (
          <div key={e.title} className="flex items-center gap-6 bg-surface px-6 py-5">
            <span className="font-mono text-sm text-accent">{e.date}</span>
            <div className="flex-1">
              <p className="font-display text-ink">{e.title}</p>
              <p className="text-xs text-ink-muted">{e.location}</p>
            </div>
            {e.highlight && <span className="rounded-full border border-accent-gold/40 px-3 py-1 font-mono text-[11px] text-accent-gold">RSVP requested</span>}
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
