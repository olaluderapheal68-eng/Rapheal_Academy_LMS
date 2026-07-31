import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const initial = [
  { name: 'Tunde Adebayo', cls: 'SS1A', parent: 'Mr. & Mrs. Adebayo', status: 'Active' },
  { name: 'Chioma Eze', cls: 'SS1A', parent: 'Mrs. Eze', status: 'Active' },
  { name: 'Ifeoma Nwachukwu', cls: 'SS2B', parent: 'Mr. Nwachukwu', status: 'Active' },
  { name: 'David Okafor', cls: 'SS2B', parent: 'Dr. & Mrs. Okafor', status: 'Active' },
]

export default function AdminStudents() {
  const [q, setQ] = useState('')
  const filtered = initial.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Students" title="Student roster">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search students…" className="w-full max-w-xs rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
        <button className="btn-primary !px-5 !py-2.5 text-xs">+ Add student</button>
      </div>
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {filtered.map((s) => (
          <div key={s.name} className="flex items-center justify-between bg-surface px-5 py-4">
            <div>
              <p className="font-display text-ink">{s.name}</p>
              <p className="text-xs text-ink-muted">{s.cls} · Guardian: {s.parent}</p>
            </div>
            <span className="rounded-full border border-accent/40 px-3 py-1 font-mono text-[11px] text-accent">{s.status}</span>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
