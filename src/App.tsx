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

// Teacher portal pages
import TeacherSchedule from '@/pages/teacher/Schedule'
import TeacherStudents from '@/pages/teacher/Students'
import TeacherLessons from '@/pages/teacher/Lessons'
import TeacherExams from '@/pages/teacher/Exams'
import TeacherExamBuilder from '@/pages/teacher/ExamBuilder'
import TeacherAssignments from '@/pages/teacher/Assignments'
import TeacherAttendance from '@/pages/teacher/Attendance'
import TeacherMessages from '@/pages/teacher/Messages'
import TeacherClassTools from '@/pages/teacher/ClassTools'
import TeacherProfile from '@/pages/teacher/Profile'

// Parent portal pages
import ChildSchedule from '@/pages/parent/ChildSchedule'
import ParentAttendance from '@/pages/parent/Attendance'
import ExamTracking from '@/pages/parent/ExamTracking'
import ParentResults from '@/pages/parent/Results'
import ParentAssignments from '@/pages/parent/Assignments'
import ParentEvents from '@/pages/parent/Events'
import ParentMessages from '@/pages/parent/Messages'
import ParentAnnouncements from '@/pages/parent/Announcements'

// Admin portal pages
import AdminTeachers from '@/pages/admin/Teachers'
import AdminStudents from '@/pages/admin/Students'
import AdminClasses from '@/pages/admin/Classes'
import AdminLessons from '@/pages/admin/Lessons'
import AdminExams from '@/pages/admin/Exams'
import AdminAssignments from '@/pages/admin/Assignments'
import AdminResults from '@/pages/admin/Results'
import AdminAssistance from '@/pages/admin/Assistance'
import AdminEvents from '@/pages/admin/Events'
import AdminMessages from '@/pages/admin/Messages'
import AdminAnnouncements from '@/pages/admin/Announcements'
import AdminProfile from '@/pages/admin/Profile'
import AdminSettings from '@/pages/admin/Settings'
import AdminLogout from '@/pages/admin/Logout'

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
    pageMap: {
      '/admin/teachers': <AdminTeachers />,
      '/admin/students': <AdminStudents />,
      '/admin/classes': <AdminClasses />,
      '/admin/lessons': <AdminLessons />,
      '/admin/exams': <AdminExams />,
      '/admin/assignments': <AdminAssignments />,
      '/admin/results': <AdminResults />,
      '/admin/assistance': <AdminAssistance />,
      '/admin/events': <AdminEvents />,
      '/admin/messages': <AdminMessages />,
      '/admin/announcements': <AdminAnnouncements />,
      '/admin/profile': <AdminProfile />,
      '/admin/settings': <AdminSettings />,
      '/admin/logout': <AdminLogout />,
    },
  },
  {
    role: 'teacher',
    home: '/teacher',
    homeElement: <TeacherDashboard />,
    routes: teacherRoutes,
    pageMap: {
      '/teacher/schedule': <TeacherSchedule />,
      '/teacher/students': <TeacherStudents />,
      '/teacher/lessons': <TeacherLessons />,
      '/teacher/exams': <TeacherExams />,
      '/teacher/exams/create': <TeacherExamBuilder />,
      '/teacher/assignments': <TeacherAssignments />,
      '/teacher/attendance': <TeacherAttendance />,
      '/teacher/messages': <TeacherMessages />,
      '/teacher/class-tools': <TeacherClassTools />,
      '/teacher/profile': <TeacherProfile />,
    },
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
    pageMap: {
      '/parent/children-schedule': <ChildSchedule />,
      '/parent/attendance': <ParentAttendance />,
      '/parent/exam-tracking': <ExamTracking />,
      '/parent/results': <ParentResults />,
      '/parent/assignments': <ParentAssignments />,
      '/parent/events': <ParentEvents />,
      '/parent/messages': <ParentMessages />,
      '/parent/announcements': <ParentAnnouncements />,
    },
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
