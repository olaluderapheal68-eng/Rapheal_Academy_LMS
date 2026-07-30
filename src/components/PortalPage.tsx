import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import PortalHeader from '@/components/PortalHeader'

export default function PortalPage({
  roleLabel,
  backTo,
  eyebrow,
  title,
  body,
  children,
}: {
  roleLabel: string
  backTo: string
  eyebrow: string
  title: string
  body?: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-void">
      <PortalHeader roleLabel={roleLabel} />
      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-14">
        <Link to={backTo} className="mb-6 inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink">
          ← Back to dashboard
        </Link>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">{title}</h1>
        {body && <p className="mt-3 max-w-xl text-sm text-ink-muted">{body}</p>}

        <div className="mt-10">{children}</div>
      </main>
    </div>
  )
}
