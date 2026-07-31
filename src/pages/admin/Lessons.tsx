import PortalPage from '@/components/PortalPage'

const lessons = [
  { title: 'Quadratic equations — factoring method', cls: 'SS1A', teacher: 'Mr. Okonkwo', status: 'Published' },
  { title: 'Introduction to trigonometric ratios', cls: 'SS2B', teacher: 'Mr. Okonkwo', status: 'Published' },
  { title: 'Photosynthesis and cellular respiration', cls: 'SS1A', teacher: 'Mr. Hassan', status: 'Published' },
  { title: 'Calculus: limits and continuity', cls: 'SS3A', teacher: 'Mr. Okonkwo', status: 'Draft' },
]

export default function AdminLessons() {
  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Lessons" title="Lesson scheduling oversight">
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {lessons.map((l, i) => (
          <div key={i} className="flex items-center justify-between bg-surface px-5 py-4">
            <div>
              <p className="font-display text-ink">{l.title}</p>
              <p className="text-xs text-ink-muted">{l.cls} · {l.teacher}</p>
            </div>
            <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${l.status === 'Published' ? 'border-accent/40 text-accent' : 'border-line text-ink-muted'}`}>{l.status}</span>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
