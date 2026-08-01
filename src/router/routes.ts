// Central route map for Rapheal Academy LMS.
//
// Build order:
//  1. Public marketing website (this file's `publicRoutes`) — visitors see
//     this before ever logging in.
//  2. Auth — /login, with role selection.
//  3. Role dashboards (student -> teacher -> parent -> admin), each gated
//     behind login via <ProtectedRoute/>.
//
// Each entry that isn't built yet renders <ComingSoon/> with this metadata
// until its turn in the build order — so the app never 404s as we go
// page by page. Flip `built: true` here once a page has a real component.

export type RouteGroup = 'public' | 'auth' | 'admin' | 'teacher' | 'student' | 'parent'

export interface RouteMeta {
  path: string
  label: string
  group: RouteGroup
  description: string
  built?: boolean
}

export const publicRoutes: RouteMeta[] = [
  { path: '/', label: 'Home', group: 'public', description: 'Hero, quick stats, programs, testimonials and latest news.', built: true },
  { path: '/about', label: 'About Us', group: 'public', description: 'School history, vision, mission, values, principal\u2019s message and accreditations.', built: true },
  { path: '/academics', label: 'Academics', group: 'public', description: 'Nursery, Primary, Secondary and College curriculum, departments and learning approach.', built: true },
  { path: '/admissions', label: 'Admissions', group: 'public', description: 'Requirements, application process, tuition overview, forms and FAQs.', built: true },
  { path: '/news', label: 'News & Events', group: 'public', description: 'Announcements, upcoming events, gallery highlights and blog.', built: true },
  { path: '/gallery', label: 'Gallery', group: 'public', description: 'Photos and videos of classrooms, labs, sports and school life.', built: true },
  { path: '/facilities', label: 'Facilities', group: 'public', description: 'Classrooms, ICT and science labs, library, hostel, sports and transport.', built: true },
  { path: '/contact', label: 'Contact Us', group: 'public', description: 'Contact form, map, phone, email, office hours and social links.', built: true },
  { path: '/careers', label: 'Careers', group: 'public', description: 'Job vacancies and an online application form.', built: true },
  { path: '/faq', label: 'FAQ', group: 'public', description: 'Frequently asked questions for parents and prospective students.', built: true },
]

export const legalRoutes: RouteMeta[] = [
  { path: '/terms', label: 'Terms of Service', group: 'public', description: 'Terms governing use of the school website and portal.', built: true },
  { path: '/privacy', label: 'Privacy Policy', group: 'public', description: 'How Rapheal Academy collects, uses and protects data.', built: true },
]

export const authRoutes: RouteMeta[] = [
  { path: '/login', label: 'Sign in', group: 'auth', description: 'Role-aware sign-in for admins, teachers, students and parents.', built: true },
]

export const adminRoutes: RouteMeta[] = [
  { path: '/admin', label: 'Admin home', group: 'admin', description: 'Overview of the whole school.', built: true },
  { path: '/admin/teachers', label: 'Teachers', group: 'admin', description: 'Manage teaching staff.' , built: true },
  { path: '/admin/students', label: 'Students', group: 'admin', description: 'Manage the student roster.' , built: true },
  { path: '/admin/classes', label: 'Classes', group: 'admin', description: 'Manage classes and sections.' , built: true },
  { path: '/admin/lessons', label: 'Lessons', group: 'admin', description: 'Oversee lesson scheduling.' , built: true },
  { path: '/admin/exams', label: 'Exams', group: 'admin', description: 'Configure and monitor exams.' , built: true },
  { path: '/admin/assignments', label: 'Assignments', group: 'admin', description: 'Track assignments school-wide.' , built: true },
  { path: '/admin/results', label: 'Results', group: 'admin', description: 'Review and publish results.' , built: true },
  { path: '/admin/assistance', label: 'Assistance', group: 'admin', description: 'Helpdesk and support tools.' , built: true },
  { path: '/admin/events', label: 'Events', group: 'admin', description: 'Manage the school calendar.' , built: true },
  { path: '/admin/messages', label: 'Messages', group: 'admin', description: 'School-wide messaging.' , built: true },
  { path: '/admin/announcements', label: 'Announcements', group: 'admin', description: 'Publish system-wide announcements.' , built: true },
  { path: '/admin/profile', label: 'Profile', group: 'admin', description: 'Admin profile and access.' , built: true },
  { path: '/admin/settings', label: 'Settings', group: 'admin', description: 'Global system configuration.' , built: true },
  { path: '/admin/logout', label: 'Log out', group: 'admin', description: 'End the admin session.' , built: true },
]

export const teacherRoutes: RouteMeta[] = [
  { path: '/teacher', label: 'Teacher dashboard', group: 'teacher', description: 'A teacher\u2019s day at a glance.' , built: true },
  { path: '/teacher/schedule', label: 'Timetable', group: 'teacher', description: 'Personal teaching schedule.' , built: true },
  { path: '/teacher/students', label: 'Students', group: 'teacher', description: 'Assigned student roster.' , built: true },
  { path: '/teacher/lessons', label: 'Lessons', group: 'teacher', description: 'Lesson plans and resources.' , built: true },
  { path: '/teacher/exams', label: 'Exams', group: 'teacher', description: 'Exam administration.' , built: true },
  { path: '/teacher/exams/create', label: 'Set new exam', group: 'teacher', description: 'Build a class or entrance exam with your own questions.', built: true },
  { path: '/teacher/assignments', label: 'Assignments', group: 'teacher', description: 'Create, grade and track assignments.' , built: true },
  { path: '/teacher/attendance', label: 'Attendance', group: 'teacher', description: 'Record daily attendance.' , built: true },
  { path: '/teacher/messages', label: 'Messages', group: 'teacher', description: 'Message students, parents and the office.', built: true },
  { path: '/teacher/class-tools', label: 'Class tools', group: 'teacher', description: 'Own-class actions only.' , built: true },
  { path: '/teacher/profile', label: 'Profile', group: 'teacher', description: 'Teacher profile.' , built: true },
]

export const studentRoutes: RouteMeta[] = [
  { path: '/student', label: 'Student dashboard', group: 'student', description: 'Upcoming classes, deadlines and results.', built: true },
  { path: '/student/schedule', label: 'Schedule', group: 'student', description: 'Personal class schedule.', built: true },
  { path: '/student/exams', label: 'Exams', group: 'student', description: 'Online exam interface.', built: true },
  { path: '/student/assignments', label: 'Assignments', group: 'student', description: 'Assignment submissions.', built: true },
  { path: '/student/results', label: 'Results', group: 'student', description: 'Progress reports and results.', built: true },
  { path: '/student/attendance', label: 'Attendance', group: 'student', description: 'Attendance history.', built: true },
  { path: '/student/events', label: 'Events', group: 'student', description: 'School events and activities.', built: true },
  { path: '/student/messages', label: 'Messages', group: 'student', description: 'Messages with teachers.', built: true },
]

export const parentRoutes: RouteMeta[] = [
  { path: '/parent', label: 'Parent dashboard', group: 'parent', description: 'A summary of your child\u2019s day.' , built: true },
  { path: '/parent/children-schedule', label: 'Child schedule', group: 'parent', description: 'Your child\u2019s class schedule.' , built: true },
  { path: '/parent/attendance', label: 'Attendance', group: 'parent', description: 'Daily attendance verification.' , built: true },
  { path: '/parent/exam-tracking', label: 'Exam tracking', group: 'parent', description: 'Exam performance overview.' , built: true },
  { path: '/parent/results', label: 'Results', group: 'parent', description: 'Results and grades.' , built: true },
  { path: '/parent/assignments', label: 'Assignments', group: 'parent', description: 'Assignment status.' , built: true },
  { path: '/parent/events', label: 'Events', group: 'parent', description: 'Event and activity calendar.' , built: true },
  { path: '/parent/messages', label: 'Messages', group: 'parent', description: 'Secure messaging with staff.' , built: true },
  { path: '/parent/announcements', label: 'Announcements', group: 'parent', description: 'Critical school announcements.' , built: true },
]

export const allRoutes: RouteMeta[] = [
  ...publicRoutes,
  ...legalRoutes,
  ...authRoutes,
  ...studentRoutes,
  ...teacherRoutes,
  ...parentRoutes,
  ...adminRoutes,
]

// What shows up in the nav search palette — the public site + login only.
// Dashboard sub-pages aren't reachable until a role has signed in.
export const searchableRoutes: RouteMeta[] = [...publicRoutes, ...authRoutes]
