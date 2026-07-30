import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

const sections = [
  { title: '1. What we collect', body: 'Name, contact details, academic records and attendance data for students, and contact details for parents and staff.' },
  { title: '2. How we use it', body: 'Solely to run the school day — enrollment, grading, attendance tracking, and communication between staff, students and parents.' },
  { title: '3. Who can see it', body: 'Access is role-based: teachers see only their own classes, parents see only their own children, and admins oversee the full system.' },
  { title: '4. Data retention', body: 'Academic records are retained for the duration of enrollment plus 7 years, in line with education-sector recordkeeping norms.' },
  { title: '5. Your rights', body: 'Parents and students may request a copy of their stored data, or its correction, by contacting the school office.' },
]

export default function Privacy() {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero eyebrow="Legal" title="Privacy Policy" body="Last updated July 2026." />
      <section className="mx-auto max-w-3xl px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-lg text-ink">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}
