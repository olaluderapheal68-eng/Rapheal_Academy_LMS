import DashboardShell from '@/components/DashboardShell'
import { teacherRoutes } from '@/router/routes'
import { useAuth } from '@/context/AuthContext'

export default function TeacherDashboard() {
  const { user } = useAuth()
  return (
    <DashboardShell
      roleLabel="Teacher"
      greeting={`Good to see you${user?.name ? ', ' + user.name : ''} — here's your day.`}
      tools={teacherRoutes.filter((r) => r.path !== '/teacher' && r.path.split('/').length <= 3)}
    />
  )
}
