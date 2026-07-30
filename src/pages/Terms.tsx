import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

const sections = [
  { title: '1. Acceptance of terms', body: 'By accessing this website or the LMS portal, you agree to these terms. If you do not agree, please discontinue use.' },
  { title: '2. Use of the portal', body: 'Portal accounts are issued per person and role. Sharing login credentials or accessing another user\u2019s data is prohibited.' },
  { title: '3. Content ownership', body: 'Lesson materials, assessments and school branding remain the property of Rapheal Academy unless stated otherwise.' },
  { title: '4. Acceptable use', body: 'Users may not upload harmful content, attempt to bypass access controls, or use the portal for purposes unrelated to school activity.' },
  { title: '5. Changes to these terms', body: 'These terms may be updated periodically. Continued use of the site after changes constitutes acceptance.' },
]

export default function Terms() {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero eyebrow="Legal" title="Terms of Service" body="Last updated July 2026." />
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
