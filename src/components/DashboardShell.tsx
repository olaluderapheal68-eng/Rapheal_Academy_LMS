import { Link } from 'react-router-dom'
import PortalHeader from '@/components/PortalHeader'
import type { RouteMeta } from '@/router/routes'

export default function DashboardShell({
  roleLabel,
  greeting,
  tools,
}: {
  roleLabel: string
  greeting: string
  tools: RouteMeta[]
}) {
  return (
    <div className="min-h-screen bg-void">
      <PortalHeader roleLabel={roleLabel} />

      <main className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <span className="eyebrow">{roleLabel} dashboard</span>
        <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">{greeting}</h1>
        <p className="mt-3 max-w-xl text-sm text-ink-muted">
          Pick a tool below to get started.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link
              key={t.path}
              to={t.path}
              className="group glass rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-accent/40"
            >
              <h3 className="font-display text-lg text-ink">{t.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t.description}</p>
              <span className="mt-5 flex items-center gap-2 text-xs font-semibold text-accent">
                Open
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
