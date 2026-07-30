import DashboardShell from '@/components/DashboardShell'
import { studentRoutes } from '@/router/routes'
import { useAuth } from '@/context/AuthContext'

export default function StudentDashboard() {
  const { user } = useAuth()
  return (
    <DashboardShell
      roleLabel="Student"
      greeting={`Hey${user?.name ? ' ' + user.name : ''} — here's what's on today.`}
      tools={studentRoutes.filter((r) => r.path !== '/student')}
    />
  )
}
