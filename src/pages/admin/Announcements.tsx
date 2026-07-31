import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const initial = [
  { tag: 'Critical', title: 'Term 2 resumption date confirmed for all levels', date: 'Jul 21, 2026' },
  { tag: 'General', title: 'New ICT lab opens in the Secondary block', date: 'Jun 28, 2026' },
]

export default function AdminAnnouncements() {
  const [items, setItems] = useState(initial)
  const [title, setTitle] = useState('')

  const publish = () => {
    if (!title.trim()) return
    setItems((i) => [{ tag: 'General', title, date: 'Today' }, ...i])
    setTitle('')
  }

  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Announcements" title="Publish system-wide announcements">
      <div className="mb-6 flex gap-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New announcement…" className="flex-1 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
        <button onClick={publish} className="btn-primary !px-5 !py-2.5 text-xs">Publish</button>
      </div>
      <div className="space-y-3">
        {items.map((a, i) => (
          <div key={i} className="rounded-2xl border border-line p-5">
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
