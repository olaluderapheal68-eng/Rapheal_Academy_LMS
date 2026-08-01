import { useState, type FormEvent } from 'react'
import PortalPage from '@/components/PortalPage'
import { usePersistentState } from '@/lib/usePersistentState'

interface Klass { id: string; name: string; division: string; teacher: string; students: number }

const seed: Klass[] = [
  { id: 'k1', name: 'SS1A', division: 'Secondary', teacher: 'Mrs. Folake Adeyemi', students: 32 },
  { id: 'k2', name: 'SS2B', division: 'Secondary', teacher: 'Mr. Bello Hassan', students: 29 },
  { id: 'k3', name: 'SS3A', division: 'Secondary', teacher: 'Mrs. Grace Umeh', students: 24 },
  { id: 'k4', name: 'Primary 4', division: 'Primary', teacher: 'Mrs. Ada Nwosu', students: 27 },
]

const divisions = ['Nursery', 'Primary', 'Secondary', 'College']

export default function AdminClasses() {
  const [classes, setClasses] = usePersistentState<Klass[]>('rapheal_admin_classes_v1', seed)
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [division, setDivision] = useState(divisions[2])
  const [teacher, setTeacher] = useState('')

  const add = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setClasses((c) => [{ id: `k-${Date.now()}`, name, division, teacher: teacher || 'Unassigned', students: 0 }, ...c])
    setName('')
    setTeacher('')
    setShowForm(false)
  }

  const remove = (id: string) => setClasses((c) => c.filter((x) => x.id !== id))

  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Classes" title="Classes &amp; sections">
      <div className="mb-6 flex justify-end">
        <button onClick={() => setShowForm((v) => !v)} className="btn-primary !px-5 !py-2.5 text-xs">
          {showForm ? 'Cancel' : '+ New class'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={add} className="mb-6 grid gap-3 rounded-2xl border border-line p-5 sm:grid-cols-3">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Class name (e.g. SS1C)" className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
          <select value={division} onChange={(e) => setDivision(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none">
            {divisions.map((d) => <option key={d}>{d}</option>)}
          </select>
          <input value={teacher} onChange={(e) => setTeacher(e.target.value)} placeholder="Class teacher" className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
          <button type="submit" className="btn-primary !px-5 !py-2.5 text-xs sm:col-span-3">Create class</button>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((c) => (
          <div key={c.id} className="glass rounded-2xl p-6">
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs text-accent-gold">{c.division}</span>
              <button onClick={() => remove(c.id)} className="text-[11px] text-ink-faint hover:text-accent-gold">Delete</button>
            </div>
            <h3 className="mt-2 font-display text-xl text-ink">{c.name}</h3>
            <p className="mt-2 text-sm text-ink-muted">Class teacher: {c.teacher}</p>
            <p className="mt-1 text-sm text-ink-muted">{c.students} students</p>
          </div>
        ))}
        {classes.length === 0 && <p className="text-sm text-ink-muted">No classes yet.</p>}
      </div>
    </PortalPage>
  )
}
