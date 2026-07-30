# Rapheal Academy — Public Website + LMS

React + TypeScript + Tailwind, built with Vite. A modern school website that
sits in front of the LMS — the dashboards are only reachable after Login.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## What's built

**Public website (fully built, all real content):**
- `/` Home — hero, quick stats, featured programs, testimonials, latest news
- `/about` — history, vision & mission, values, principal's message, accreditations
- `/academics` — Nursery/Primary/Secondary/College curriculum & departments
- `/admissions` — requirements, process, tuition table, downloadable forms, online application, FAQs
- `/news` — announcements, upcoming events, gallery teaser, blog
- `/gallery` — filterable photo/video grid
- `/facilities` — classrooms, labs, library, hostel, sports, transport
- `/contact` — contact form, embedded map, office info
- `/careers` — job listings + online application form
- `/faq` — grouped, accordion FAQs
- `/terms`, `/privacy` — legal pages

**Site-wide features:** sticky navbar with a "More" dropdown, responsive mobile
menu, ⌘K search palette (`SearchModal`), light/dark mode toggle (persisted,
respects system preference on first visit), smooth scrolling, reduced-motion
support, newsletter signup in the footer.

**Auth & dashboards:**
- `/login` — role picker (Admin / Teacher / Student / Parent) + demo sign-in
- `/admin`, `/teacher`, `/student`, `/parent` — each a real dashboard home,
  reachable **only** after signing in as that role (`ProtectedRoute` redirects
  to `/login`, or to the correct role's dashboard if you're signed in as a
  different role)
- **Student portal — fully built (8/8 pages):** dashboard home, Schedule
  (weekly timetable), Exams (upcoming/past + a working sample-question demo
  of the exam interface), Assignments (submit flow with live status), Results
  (term report card with grades and a form teacher's remark), Attendance
  (term calendar + rate), Events, and Messages (threaded inbox UI).
- Every other dashboard sub-page (Teacher, Parent, Admin — 33 routes) is
  routed and protected, currently rendering a "Coming soon" placeholder
  until it's built out.

Auth is demo-only: any email/password signs you into the role you picked,
stored in `localStorage`. Swap `AuthContext`'s `login()` for a real API call
when the backend is ready.

## Build order going forward

1. ~~Public website~~ ✅ done
2. ~~Login with role selection~~ ✅ done
3. ~~Student portal (8 pages)~~ ✅ done
4. Teacher portal (9 pages) ← next
5. Parent portal (9 pages)
6. Admin portal (15 pages)

The route map lives in `src/router/routes.ts` — flip a route's `built: true`
and swap its `<ComingSoon/>` for a real component in `App.tsx` as you go.

## Design system

- **Theme** — CSS variables in `src/index.css`, switched by a `.dark` class
  on `<html>` (`ThemeContext`). Light mode is the default; dark mode keeps
  the void-black/glassmorphism look.
- **Type** — Fraunces (display), Inter (body), JetBrains Mono (data/labels).
- **Accent** — violet primary, gold secondary, consistent across both themes.

## Structure

```
src/
  components/       Navbar, Footer, PageHero, PortalHeader, PortalPage,
                     DashboardShell, ThemeToggle, SearchModal, ProtectedRoute
  context/          ThemeContext, AuthContext
  pages/            One file per public page + Login
  pages/dashboards/ One file per role dashboard home
  pages/student/    Student portal's 7 inner pages
  router/routes.ts  Central route map — single source of truth for App.tsx
  App.tsx           Wires everything to <Routes>
  main.tsx          Entry point — wraps App in ThemeProvider + AuthProvider
```
