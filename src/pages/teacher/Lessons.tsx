import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const initial = [
  { title: 'Quadratic equations — factoring method', cls: 'SS1A', date: 'Aug 01, 2026', status: 'Published' },
  { title: 'Introduction to trigonometric ratios', cls: 'SS2B', date: 'Aug 01, 2026', status: 'Published' },
  { title: 'Calculus: limits and continuity', cls: 'SS3A', date: 'Jul 30, 2026', status: 'Draft' },
]

export default function TeacherLessons() {
  const [lessons, setLessons] = useState(initial)
  const [title, setTitle] = useState('')
  const [cls, setCls] = useState('SS1A')

  const add = () => {
    if (!title.trim()) return
    setLessons((l) => [{ title, cls, date: 'Today', status: 'Draft' }, ...l])
    setTitle('')
  }

  return (
    <PortalPage roleLabel="Teacher" backTo="/teacher" eyebrow="Lessons" title="Lesson plans & resources">
      <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-line p-5 sm:flex-row">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New lesson title…" className="flex-1 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
        <select value={cls} onChange={(e) => setCls(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none">
          <option>SS1A</option>
          <option>SS2B</option>
          <option>SS3A</option>
        </select>
        <button onClick={add} className="btn-primary !px-5 !py-2.5 text-xs">Add lesson</button>
      </div>

      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {lessons.map((l, i) => (
          <div key={i} className="flex items-center justify-between bg-surface px-5 py-4">
            <div>
              <p className="font-display text-ink">{l.title}</p>
              <p className="text-xs text-ink-muted">{l.cls} · {l.date}</p>
            </div>
            <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${l.status === 'Published' ? 'border-accent/40 text-accent' : 'border-line text-ink-muted'}`}>
              {l.status}
            </span>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
