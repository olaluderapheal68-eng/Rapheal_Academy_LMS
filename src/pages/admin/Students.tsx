import { useState, type FormEvent } from 'react'
import PortalPage from '@/components/PortalPage'
import { usePersistentState } from '@/lib/usePersistentState'
import { classNames } from '@/lib/rosters'

interface Student { id: string; name: string; cls: string; parent: string; status: string }

const seed: Student[] = [
  { id: 's1', name: 'Tunde Adebayo', cls: 'SS1A', parent: 'Mr. & Mrs. Adebayo', status: 'Active' },
  { id: 's2', name: 'Chioma Eze', cls: 'SS1A', parent: 'Mrs. Eze', status: 'Active' },
  { id: 's3', name: 'Ifeoma Nwachukwu', cls: 'SS2B', parent: 'Mr. Nwachukwu', status: 'Active' },
  { id: 's4', name: 'David Okafor', cls: 'SS2B', parent: 'Dr. & Mrs. Okafor', status: 'Active' },
]

export default function AdminStudents() {
  const [students, setStudents] = usePersistentState<Student[]>('rapheal_admin_students_v1', seed)
  const [q, setQ] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [cls, setCls] = useState(classNames[0])
  const [parent, setParent] = useState('')

  const filtered = students.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()))

  const add = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setStudents((s) => [{ id: `s-${Date.now()}`, name, cls, parent: parent || 'Not on file', status: 'Active' }, ...s])
    setName('')
    setParent('')
    setShowForm(false)
  }

  const remove = (id: string) => setStudents((s) => s.filter((x) => x.id !== id))

  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Students" title="Student roster">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search students…" className="w-full max-w-xs rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
        <button onClick={() => setShowForm((v) => !v)} className="btn-primary !px-5 !py-2.5 text-xs">
          {showForm ? 'Cancel' : '+ Add student'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={add} className="mb-6 grid gap-3 rounded-2xl border border-line p-5 sm:grid-cols-3">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
          <select value={cls} onChange={(e) => setCls(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none">
            {classNames.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input value={parent} onChange={(e) => setParent(e.target.value)} placeholder="Parent/guardian name" className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
          <button type="submit" className="btn-primary !px-5 !py-2.5 text-xs sm:col-span-3">Add student</button>
        </form>
      )}

      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {filtered.map((s) => (
          <div key={s.id} className="flex items-center justify-between bg-surface px-5 py-4">
            <div>
              <p className="font-display text-ink">{s.name}</p>
              <p className="text-xs text-ink-muted">{s.cls} · Guardian: {s.parent}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-accent/40 px-3 py-1 font-mono text-[11px] text-accent">{s.status}</span>
              <button onClick={() => remove(s.id)} className="text-xs text-ink-faint hover:text-accent-gold">Delete</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="px-5 py-6 text-center text-xs text-ink-faint">No students found.</p>}
      </div>
    </PortalPage>
  )
}
