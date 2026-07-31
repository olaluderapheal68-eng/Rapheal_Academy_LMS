import PortalPage from '@/components/PortalPage'

const tickets = [
  { from: 'Mrs. Eze (parent)', subject: 'Cannot access parent portal', status: 'Open' },
  { from: 'Mr. Bello Hassan (teacher)', subject: 'Grade sync issue for SS2B', status: 'In progress' },
  { from: 'David Okafor (student)', subject: 'Wrong class shown on schedule', status: 'Resolved' },
]

export default function AdminAssistance() {
  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Assistance" title="Helpdesk & support tools">
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {tickets.map((t, i) => (
          <div key={i} className="flex items-center justify-between bg-surface px-5 py-4">
            <div>
              <p className="font-display text-ink">{t.subject}</p>
              <p className="text-xs text-ink-muted">{t.from}</p>
            </div>
            <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${t.status === 'Resolved' ? 'border-accent/40 text-accent' : t.status === 'In progress' ? 'border-accent-gold/40 text-accent-gold' : 'border-line text-ink-muted'}`}>{t.status}</span>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
