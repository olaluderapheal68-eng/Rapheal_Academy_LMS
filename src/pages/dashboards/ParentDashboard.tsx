import DashboardShell from '@/components/DashboardShell'
import { parentRoutes } from '@/router/routes'
import { useAuth } from '@/context/AuthContext'

export default function ParentDashboard() {
  const { user } = useAuth()
  return (
    <DashboardShell
      roleLabel="Parent"
      greeting={`Welcome back${user?.name ? ', ' + user.name : ''} — here's your child's summary.`}
      tools={parentRoutes.filter((r) => r.path !== '/parent')}
    />
  )
}
