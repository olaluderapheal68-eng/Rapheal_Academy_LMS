import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import DashboardHeader from '@/components/DashboardHeader'

export default function DashboardPageShell({
  roleLabel,
  homePath,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  roleLabel: string
  homePath: string
  eyebrow: string
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-void">
      <DashboardHeader roleLabel={roleLabel} />
      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-14">
        <Link to={homePath} className="text-xs text-ink-muted hover:text-ink">
          ← Back to dashboard
        </Link>
        <span className="eyebrow mt-5 block">{eyebrow}</span>
        <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 max-w-xl text-sm text-ink-muted">{subtitle}</p>}
        <div className="mt-10">{children}</div>
      </main>
    </div>
  )
}
