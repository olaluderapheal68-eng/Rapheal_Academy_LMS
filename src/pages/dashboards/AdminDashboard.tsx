import DashboardShell from '@/components/DashboardShell'
import { adminRoutes } from '@/router/routes'
import { useAuth } from '@/context/AuthContext'

export default function AdminDashboard() {
  const { user } = useAuth()
  return (
    <DashboardShell
      roleLabel="Admin"
      greeting={`Welcome back${user?.name ? ', ' + user.name : ''} — here's the school at a glance.`}
      tools={adminRoutes.filter((r) => r.path !== '/admin')}
    />
  )
}
