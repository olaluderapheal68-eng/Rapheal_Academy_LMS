import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const initial = [
  { cls: 'SS1A', subject: 'Mathematics', teacher: 'Mr. Okonkwo', status: 'Pending review' },
  { cls: 'SS2B', subject: 'Chemistry', teacher: 'Mr. Hassan', status: 'Pending review' },
  { cls: 'SS3A', subject: 'Further Mathematics', teacher: 'Mr. Okonkwo', status: 'Published' },
]

export default function AdminResults() {
  const [rows, setRows] = useState(initial)
  const approve = (i: number) => setRows((r) => r.map((row, idx) => (idx === i ? { ...row, status: 'Published' } : row)))

  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Results" title="Review & publish results">
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center justify-between bg-surface px-5 py-4">
            <div>
              <p className="font-display text-ink">{r.cls} · {r.subject}</p>
              <p className="text-xs text-ink-muted">{r.teacher}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${r.status === 'Published' ? 'border-accent-gold/40 text-accent-gold' : 'border-line text-ink-muted'}`}>{r.status}</span>
              {r.status === 'Pending review' && (
                <button onClick={() => approve(i)} className="btn-ghost !px-4 !py-2 text-xs">Approve & publish</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
