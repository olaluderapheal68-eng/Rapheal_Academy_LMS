import PortalPage from '@/components/PortalPage'

const announcements = [
  { tag: 'Critical', title: 'Term 2 resumption date confirmed for all levels', date: 'Jul 21, 2026' },
  { tag: 'General', title: 'New ICT lab opens in the Secondary block', date: 'Jun 28, 2026' },
  { tag: 'General', title: 'Uniform supplier changing for the new session', date: 'Jun 15, 2026' },
]

export default function ParentAnnouncements() {
  return (
    <PortalPage roleLabel="Parent" backTo="/parent" eyebrow="Announcements" title="Critical school announcements">
      <div className="space-y-3">
        {announcements.map((a) => (
          <div key={a.title} className="rounded-2xl border border-line p-5">
            <div className="flex items-center justify-between">
              <span className={`font-mono text-xs ${a.tag === 'Critical' ? 'text-accent-gold' : 'text-ink-faint'}`}>{a.tag}</span>
              <span className="font-mono text-xs text-ink-faint">{a.date}</span>
            </div>
            <p className="mt-2 font-display text-ink">{a.title}</p>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
