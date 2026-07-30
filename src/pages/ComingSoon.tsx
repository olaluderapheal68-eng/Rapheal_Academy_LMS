import { Link } from 'react-router-dom'
import type { RouteMeta } from '@/router/routes'

const groupLabel: Record<RouteMeta['group'], string> = {
  public: 'Public site',
  auth: 'Authentication',
  admin: 'Admin portal',
  teacher: 'Teacher portal',
  student: 'Student portal',
  parent: 'Parent portal',
}

export default function ComingSoon({ route }: { route: RouteMeta }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-void px-6 text-center">
      <span className="eyebrow mb-5">{groupLabel[route.group]}</span>
      <h1 className="font-display text-3xl text-ink sm:text-4xl">{route.label}</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">{route.description}</p>
      <p className="mt-1 font-mono text-xs text-ink-faint">{route.path}</p>

      <div className="mt-8 glass rounded-2xl px-6 py-4">
        <p className="font-mono text-xs tracking-wide text-gold-400">
          Under construction — built page by page
        </p>
      </div>

      <Link to="/" className="btn-ghost mt-10 !px-6 !py-2.5 text-xs">
        ← Back to home
      </Link>
    </main>
  )
}
