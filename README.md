# Rapheal Academy — Public Website + LMS

React + TypeScript + Tailwind, built with Vite. A modern school website in
front of a full role-based LMS — every dashboard is only reachable after
logging in.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Status: all 4 portals built, plus a real entrance-exam system

**Public website (10 pages, all real content):** Home, About, Academics,
Admissions, News & Events, Gallery, Facilities, Contact, Careers, FAQ, plus
Terms & Privacy.

**`/login`** — role picker (Admin / Teacher / Student / Parent). Demo auth:
any email/password signs you into the role you pick, stored in
`localStorage`.

**Student portal** (8/8), **Teacher portal** (9/9 + an exam builder),
**Parent portal** (9/9), **Admin portal** (15/15) — see the previous
sections below for what each page does.

### The exam system (new)

`src/context/ExamContext.tsx` is a shared, localStorage-backed store of
exams (`entrance` and `class` types), each with real MCQ questions and a
correct answer per question. It's shared across the whole app, so an exam a
teacher creates is the exact exam an applicant sits.

- **Teacher → Exams → Set new exam** (`/teacher/exams/create`): a teacher
  picks *Class exam* or *Entrance exam*, a subject, a class or division,
  date/time/duration, and writes the actual multiple-choice questions
  (prompt + 4 options + which one is correct). Publishing adds it to the
  shared store.
- **Admissions → Apply now**: after filling in the applicant's name and
  division, the flow looks up the entrance exam for that division from the
  same store and shows who set it, the subject, date/time and duration.
  "Start exam now (demo)" launches the real, timed test: a live countdown
  (real seconds, auto-submits at zero), one question at a time with
  **Previous / Next**, a progress bar, and a **Submit exam** button that
  works from any question. On submit it's **auto-graded** against the
  correct answers and shows a score, percentage, and pass/fail.
  Nursery applicants skip the written exam (play-based observation instead,
  matching the Admissions FAQ).
- **Teacher → Assignments**: submissions are no longer just a status badge
  — clicking one expands the student's actual submitted work, and the
  teacher enters a score (capped to the assignment's max) and feedback,
  which saves back to that student's record.

Three entrance exams (Primary/Secondary/College) and two class exams ship
pre-seeded so the Admissions flow always has something to show, even before
a teacher creates one.

## What's left

Everything is routed, protected and built with realistic demo data. The
obvious next step is a real backend: swap `ExamContext`'s localStorage for
API calls, and `AuthContext.login()` for real authentication — the UI
already expects that shape, so it's a data-layer swap rather than a rebuild.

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
                     DashboardShell, ThemeToggle, SearchModal, ProtectedRoute,
                     AdmissionExamFlow
  context/          ThemeContext, AuthContext, ExamContext
  pages/            Public pages + Login
  pages/dashboards/ Dashboard home per role
  pages/student/    Student portal's 7 inner pages
  pages/teacher/    Teacher portal's 9 inner pages (incl. exam builder)
  pages/parent/     Parent portal's 8 inner pages
  pages/admin/      Admin portal's 14 inner pages
  router/routes.ts  Central route map — single source of truth for App.tsx
  App.tsx           Wires everything to <Routes>, incl. ProtectedRoute
  main.tsx          Entry point — Theme/Auth/Exam providers wrap the app
```
