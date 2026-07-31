import PortalPage from '@/components/PortalPage'

const classes = [
  { name: 'SS1A', division: 'Secondary', teacher: 'Mrs. Folake Adeyemi', students: 32 },
  { name: 'SS2B', division: 'Secondary', teacher: 'Mr. Bello Hassan', students: 29 },
  { name: 'SS3A', division: 'Secondary', teacher: 'Mrs. Grace Umeh', students: 24 },
  { name: 'Primary 4', division: 'Primary', teacher: 'Mrs. Ada Nwosu', students: 27 },
]

export default function AdminClasses() {
  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Classes" title="Classes & sections">
      <div className="mb-6 flex justify-end">
        <button className="btn-primary !px-5 !py-2.5 text-xs">+ New class</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((c) => (
          <div key={c.name} className="glass rounded-2xl p-6">
            <span className="font-mono text-xs text-accent-gold">{c.division}</span>
            <h3 className="mt-2 font-display text-xl text-ink">{c.name}</h3>
            <p className="mt-2 text-sm text-ink-muted">Class teacher: {c.teacher}</p>
            <p className="mt-1 text-sm text-ink-muted">{c.students} students</p>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
