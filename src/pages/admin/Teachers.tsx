import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const initial = [
  { name: 'Chidi Okonkwo', dept: 'Mathematics', classes: 3, status: 'Active' },
  { name: 'Folake Adeyemi', dept: 'English', classes: 2, status: 'Active' },
  { name: 'Bello Hassan', dept: 'Sciences', classes: 4, status: 'Active' },
  { name: 'Grace Umeh', dept: 'Humanities', classes: 2, status: 'On leave' },
]

export default function AdminTeachers() {
  const [teachers] = useState(initial)
  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Teachers" title="Teaching staff">
      <div className="mb-6 flex justify-end">
        <button className="btn-primary !px-5 !py-2.5 text-xs">+ Add teacher</button>
      </div>
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {teachers.map((t) => (
          <div key={t.name} className="flex items-center justify-between bg-surface px-5 py-4">
            <div>
              <p className="font-display text-ink">{t.name}</p>
              <p className="text-xs text-ink-muted">{t.dept} · {t.classes} classes</p>
            </div>
            <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${t.status === 'Active' ? 'border-accent/40 text-accent' : 'border-line text-ink-muted'}`}>{t.status}</span>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
