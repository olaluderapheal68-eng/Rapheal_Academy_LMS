import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const initial = [
  { date: 'Aug 04', title: 'Inter-house sports day', location: 'Main sports field' },
  { date: 'Aug 15', title: 'Parent-teacher conferences', location: 'Assembly hall' },
  { date: 'Sep 02', title: 'Founders\u2019 Day celebration', location: 'Whole campus' },
]

export default function AdminEvents() {
  const [events, setEvents] = useState(initial)
  const [title, setTitle] = useState('')

  const add = () => {
    if (!title.trim()) return
    setEvents((e) => [...e, { date: 'TBD', title, location: 'TBD' }])
    setTitle('')
  }

  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Events" title="Manage the school calendar">
      <div className="mb-6 flex gap-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New event title…" className="flex-1 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
        <button onClick={add} className="btn-primary !px-5 !py-2.5 text-xs">Add event</button>
      </div>
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {events.map((e, i) => (
          <div key={i} className="flex items-center gap-6 bg-surface px-6 py-5">
            <span className="font-mono text-sm text-accent">{e.date}</span>
            <div className="flex-1">
              <p className="font-display text-ink">{e.title}</p>
              <p className="text-xs text-ink-muted">{e.location}</p>
            </div>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
