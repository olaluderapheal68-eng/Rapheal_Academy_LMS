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

## Recent fixes

- **Everything now actually persists across a refresh, and is deletable** —
  including the seeded demo data. Teachers, students, classes, exams (and
  their questions), assignments, messages, attendance, seating charts, and
  behaviour notes are all backed by `localStorage` via one shared
  `usePersistentState` hook. Every list has a Delete button.
- **Exams now have an approval workflow.** A teacher or admin creates an
  exam, but it stays "Pending" — invisible to students/applicants — until an
  **admin approves it** from `/admin/exams`. Both `/admin/exams` and
  `/teacher/exams` can expand any exam to see its full question set.
- **Objective vs Theory questions.** The exam builder lets a teacher mark
  each question as Objective (MCQ, auto-graded) or Theory (free-text, human-
  graded). `ExamRunner` renders a text box for theory questions and only
  auto-scores the objective ones.
- **Teacher → Class tools is fully functional now**: "Message my class"
  sends a real message into the shared inbox, "Download roster" exports a
  real CSV, "Seating chart" is an interactive persisted grid, "Behaviour
  note" logs and lists real notes per student.
- **Assignments are a shared, persistent system** (`AssignmentContext`).
  What a teacher assigns is exactly what the student sees — and the student
  can actually type an answer and submit it, which the teacher then grades.
  The parent's Assignments page reads from the same store.
- **Messaging is now genuinely shared across roles** (`MessageContext`,
  fixed demo personas per role). A message from a parent to a teacher shows
  up in the teacher's own Messages page and can be replied to — including a
  brand new Teacher → Messages page that didn't exist before. There's also
  an unread-message badge in the header (the "notification").
- **Student → Exams** now has a **Past Questions** tab — browse every
  approved exam's full question set for your class, untimed and ungraded,
  separate from the timed "Available now" list.
- **Gallery & Facilities now show real, topic-matched school photos.**
  Earlier attempts used SVG illustrations with a browser-compatibility bug
  (blank tiles), then generic non-matching stock photos. This time each
  photo was found via an actual web search — a real Wikimedia Commons
  filename I verified exists, not a guessed URL — so a "Science
  laboratories" card genuinely shows a school physics lab, "Sports
  facilities" shows an actual football field, "Hostel" a real school
  dormitory, "Transportation" a real school bus, and so on
  (`src/lib/wikimedia.ts`). URLs use Wikimedia's own `Special:FilePath`
  hotlinking endpoint. Most of these photos are CC BY / CC BY-SA, which
  requires attribution — there's a credit line under both pages. Swap any
  `file` value for a real campus photo under `/public/gallery` or
  `/public/facilities` whenever you have one.
- **The three admissions forms are real, downloadable PDFs** now (in
  `/public/downloads`, generated with reportlab) instead of inert list
  items — Application Form, Medical & Immunization Form, Tuition Payment
  Schedule.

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
                     AdmissionExamFlow, ExamRunner, QuestionSetViewer,
                     MessagesInbox
  context/          ThemeContext, AuthContext, ExamContext,
                     AssignmentContext, MessageContext
  lib/              usePersistentState.ts, shuffleExam.ts, rosters.ts,
                     children.ts (parent-portal data), wikimedia.ts (real
                     Gallery/Facilities photos)
  pages/            Public pages + Login
  pages/dashboards/ Dashboard home per role
  pages/student/    Student portal's 7 inner pages
  pages/teacher/    Teacher portal's 10 inner pages (builder + messages)
  pages/parent/     Parent portal's 8 inner pages
  pages/admin/      Admin portal's 14 inner pages
  router/routes.ts  Central route map — single source of truth for App.tsx
  App.tsx           Wires everything to <Routes>, incl. ProtectedRoute
  main.tsx          Entry point — all providers wrap the app here
public/downloads/   The three real admissions PDF forms
```
