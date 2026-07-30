import { Routes, Route } from 'react-router-dom'

// Public site
import Home from '@/pages/Home'
import About from '@/pages/About'
import Academics from '@/pages/Academics'
import Admissions from '@/pages/Admissions'
import News from '@/pages/News'
import Gallery from '@/pages/Gallery'
import Facilities from '@/pages/Facilities'
import Contact from '@/pages/Contact'
import Careers from '@/pages/Careers'
import FAQ from '@/pages/FAQ'
import Terms from '@/pages/Terms'
import Privacy from '@/pages/Privacy'
import Login from '@/pages/Login'

// Dashboards
import AdminDashboard from '@/pages/dashboards/AdminDashboard'
import TeacherDashboard from '@/pages/dashboards/TeacherDashboard'
import StudentDashboard from '@/pages/dashboards/StudentDashboard'
import ParentDashboard from '@/pages/dashboards/ParentDashboard'

// Student portal pages
import StudentSchedule from '@/pages/student/Schedule'
import StudentExams from '@/pages/student/Exams'
import StudentAssignments from '@/pages/student/Assignments'
import StudentResults from '@/pages/student/Results'
import StudentAttendance from '@/pages/student/Attendance'
import StudentEvents from '@/pages/student/Events'
import StudentMessages from '@/pages/student/Messages'

import ComingSoon from '@/pages/ComingSoon'
import ProtectedRoute from '@/components/ProtectedRoute'
import {
  adminRoutes,
  teacherRoutes,
  studentRoutes,
  parentRoutes,
  type RouteMeta,
} from '@/router/routes'
import type { Role } from '@/context/AuthContext'
import type { ReactElement } from 'react'

interface DashboardGroup {
  role: Role
  home: string
  homeElement: ReactElement
  routes: RouteMeta[]
  /** Real pages for this role's sub-routes, keyed by path. Anything not
   *  listed here still renders <ComingSoon/> so the app never 404s. */
  pageMap?: Record<string, ReactElement>
}

const dashboardGroups: DashboardGroup[] = [
  {
    role: 'admin',
    home: '/admin',
    homeElement: <AdminDashboard />,
    routes: adminRoutes,
  },
  {
    role: 'teacher',
    home: '/teacher',
    homeElement: <TeacherDashboard />,
    routes: teacherRoutes,
  },
  {
    role: 'student',
    home: '/student',
    homeElement: <StudentDashboard />,
    routes: studentRoutes,
    pageMap: {
      '/student/schedule': <StudentSchedule />,
      '/student/exams': <StudentExams />,
      '/student/assignments': <StudentAssignments />,
      '/student/results': <StudentResults />,
      '/student/attendance': <StudentAttendance />,
      '/student/events': <StudentEvents />,
      '/student/messages': <StudentMessages />,
    },
  },
  {
    role: 'parent',
    home: '/parent',
    homeElement: <ParentDashboard />,
    routes: parentRoutes,
  },
]

export default function App() {
  return (
    <Routes>
      {/* Public marketing site */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/academics" element={<Academics />} />
      <Route path="/admissions" element={<Admissions />} />
      <Route path="/news" element={<News />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/facilities" element={<Facilities />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />

      {/* Auth — the only way into the dashboards below */}
      <Route path="/login" element={<Login />} />

      {/* Role dashboards — every route here is gated behind login */}
      {dashboardGroups.flatMap((g) => [
        <Route
          key={g.home}
          path={g.home}
          element={<ProtectedRoute role={g.role}>{g.homeElement}</ProtectedRoute>}
        />,
        ...g.routes
          .filter((r) => r.path !== g.home)
          .map((r) => (
            <Route
              key={r.path}
              path={r.path}
              element={
                <ProtectedRoute role={g.role}>
                  {g.pageMap?.[r.path] ?? <ComingSoon route={r} />}
                </ProtectedRoute>
              }
            />
          )),
      ])}

      <Route
        path="*"
        element={
          <ComingSoon
            route={{
              path: '*',
              label: 'Page not found',
              group: 'public',
              description: "That page doesn't exist.",
            }}
          />
        }
      />
    </Routes>
  )
}
