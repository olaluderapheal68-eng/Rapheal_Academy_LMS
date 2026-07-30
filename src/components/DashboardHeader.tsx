import { Link } from 'react-router-dom'
import ThemeToggle from '@/components/ThemeToggle'
import { useAuth } from '@/context/AuthContext'

export default function DashboardHeader({ roleLabel }: { roleLabel: string }) {
  const { user, logout } = useAuth()

  return (
    <header className="border-b border-line bg-surface/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-md border border-line bg-surface font-display text-sm text-accent">
            R
          </span>
          <span className="font-display text-lg text-ink">Rapheal Academy</span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-xs text-ink-faint sm:inline">
            {user?.name ?? roleLabel} portal
          </span>
          <ThemeToggle />
          <button onClick={logout} className="btn-ghost !px-4 !py-2 text-xs">
            Log out
          </button>
        </div>
      </div>
    </header>
  )
}
