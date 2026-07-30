import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const threads = [
  {
    name: 'Mr. Chidi Okonkwo',
    role: 'Mathematics',
    preview: 'Great work on the quadratic equations worksheet — a couple of corrections attached.',
    unread: true,
  },
  {
    name: 'Mrs. Folake Adeyemi',
    role: 'Form Teacher',
    preview: 'Reminder: parent-teacher conference slots open next week.',
    unread: false,
  },
  {
    name: 'Mr. Bello Hassan',
    role: 'Chemistry',
    preview: 'Lab report deadline moved to Friday — please note.',
    unread: false,
  },
]

export default function StudentMessages() {
  const [active, setActive] = useState(threads[0].name)

  return (
    <PortalPage
      roleLabel="Student"
      backTo="/student"
      eyebrow="Messages"
      title="Conversations with your teachers"
    >
      <div className="grid gap-4 lg:grid-cols-[1fr,1.4fr]">
        <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
          {threads.map((t) => (
            <button
              key={t.name}
              onClick={() => setActive(t.name)}
              className={`flex w-full flex-col items-start gap-1 px-5 py-4 text-left transition-colors ${
                active === t.name ? 'bg-surface-raised' : 'bg-surface hover:bg-surface-raised'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <p className="font-display text-sm text-ink">{t.name}</p>
                {t.unread && <span className="h-2 w-2 rounded-full bg-accent" />}
              </div>
              <p className="font-mono text-[11px] text-ink-faint">{t.role}</p>
              <p className="mt-1 line-clamp-1 text-xs text-ink-muted">{t.preview}</p>
            </button>
          ))}
        </div>

        <div className="flex flex-col rounded-2xl border border-line p-6">
          <div className="flex-1 space-y-4">
            <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-surface-raised px-4 py-3 text-sm text-ink">
              {threads.find((t) => t.name === active)?.preview}
            </div>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex gap-2">
            <input
              placeholder="Write a reply…"
              className="flex-1 rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            />
            <button type="submit" className="btn-primary !px-5 !py-2.5 text-xs">Send</button>
          </form>
        </div>
      </div>
    </PortalPage>
  )
}
