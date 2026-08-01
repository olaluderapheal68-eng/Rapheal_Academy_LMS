import { useState, type FormEvent } from 'react'
import PortalPage from '@/components/PortalPage'
import { usePersistentState } from '@/lib/usePersistentState'

interface Teacher { id: string; name: string; dept: string; classes: number; status: string }

const seed: Teacher[] = [
  { id: 't1', name: 'Chidi Okonkwo', dept: 'Mathematics', classes: 3, status: 'Active' },
  { id: 't2', name: 'Folake Adeyemi', dept: 'English', classes: 2, status: 'Active' },
  { id: 't3', name: 'Bello Hassan', dept: 'Sciences', classes: 4, status: 'Active' },
  { id: 't4', name: 'Grace Umeh', dept: 'Humanities', classes: 2, status: 'On leave' },
]

const departments = ['Mathematics', 'English', 'Sciences', 'Humanities', 'ICT & Computing', 'Physical Education']

export default function AdminTeachers() {
  const [teachers, setTeachers] = usePersistentState<Teacher[]>('rapheal_admin_teachers_v1', seed)
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [dept, setDept] = useState(departments[0])

  const add = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setTeachers((t) => [{ id: `t-${Date.now()}`, name, dept, classes: 0, status: 'Active' }, ...t])
    setName('')
    setShowForm(false)
  }

  const remove = (id: string) => setTeachers((t) => t.filter((x) => x.id !== id))

  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Teachers" title="Teaching staff">
      <div className="mb-6 flex justify-end">
        <button onClick={() => setShowForm((v) => !v)} className="btn-primary !px-5 !py-2.5 text-xs">
          {showForm ? 'Cancel' : '+ Add teacher'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={add} className="mb-6 flex flex-col gap-3 rounded-2xl border border-line p-5 sm:flex-row">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="flex-1 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
          <select value={dept} onChange={(e) => setDept(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none">
            {departments.map((d) => <option key={d}>{d}</option>)}
          </select>
          <button type="submit" className="btn-primary !px-5 !py-2.5 text-xs">Add</button>
        </form>
      )}

      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {teachers.map((t) => (
          <div key={t.id} className="flex items-center justify-between bg-surface px-5 py-4">
            <div>
              <p className="font-display text-ink">{t.name}</p>
              <p className="text-xs text-ink-muted">{t.dept} · {t.classes} classes</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${t.status === 'Active' ? 'border-accent/40 text-accent' : 'border-line text-ink-muted'}`}>{t.status}</span>
              <button onClick={() => remove(t.id)} className="text-xs text-ink-faint hover:text-accent-gold">Delete</button>
            </div>
          </div>
        ))}
        {teachers.length === 0 && <p className="px-5 py-6 text-center text-xs text-ink-faint">No teaching staff yet.</p>}
      </div>
    </PortalPage>
  )
}
