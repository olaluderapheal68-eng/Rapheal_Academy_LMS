import { Link } from 'react-router-dom'
import ThemeToggle from '@/components/ThemeToggle'
import { useAuth } from '@/context/AuthContext'
import { useMessages, PERSONAS } from '@/context/MessageContext'

const messagesPathByRole: Record<string, string> = {
  admin: '/admin/messages',
  teacher: '/teacher/messages',
  student: '/student/messages',
  parent: '/parent/messages',
}

export default function PortalHeader({ roleLabel }: { roleLabel: string }) {
  const { user, logout } = useAuth()
  const { unreadCount } = useMessages()

  const role = (user?.role ?? roleLabel.toLowerCase()) as keyof typeof PERSONAS
  const persona = PERSONAS[role] ?? PERSONAS.student
  const unread = unreadCount(persona)
  const messagesPath = messagesPathByRole[role] ?? '/'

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
          <Link to={messagesPath} className="relative grid h-9 w-9 place-items-center rounded-full border border-line text-ink-muted transition-colors hover:text-ink" aria-label="Messages">
            ✉
            {unread > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-accent-gold font-mono text-[9px] font-bold text-void">
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </Link>
          <ThemeToggle />
          <button onClick={logout} className="btn-ghost !px-4 !py-2 text-xs">
            Log out
          </button>
        </div>
      </div>
    </header>
  )
}
