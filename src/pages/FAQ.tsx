import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

const faqGroups = [
  {
    group: 'For prospective parents',
    items: [
      { q: 'What age does my child need to be to start Nursery?', a: 'Children can join Nursery from age 2, provided they meet basic self-care milestones assessed at a short observation visit.' },
      { q: 'Do you accept mid-term or mid-session transfers?', a: 'Yes, subject to space availability and a review of the applicant\u2019s most recent report cards.' },
      { q: 'Is transportation available from my area?', a: 'Bus routes currently cover Lekki, Ajah, Victoria Island and the Lagos Mainland — check the Facilities page for the full list.' },
    ],
  },
  {
    group: 'For current students & parents',
    items: [
      { q: 'How do I access the parent portal?', a: 'Use the Login button in the top navigation and select "Parent" — your login details are issued at enrollment.' },
      { q: 'How soon are exam results published?', a: 'Results are compiled and published to the student and parent portals within 5 working days of the last exam.' },
      { q: 'Who do I contact about a billing question?', a: 'Reach the bursary directly through the Contact Us page, or message your child\u2019s form teacher through the portal.' },
    ],
  },
  {
    group: 'For staff & applicants',
    items: [
      { q: 'How do I apply for an open role?', a: 'Visit the Careers page, select the role, and submit the online application with your CV attached.' },
      { q: 'Do you sponsor work permits?', a: 'This is assessed case by case for specialist roles — mention it in your application if relevant.' },
    ],
  },
]

export default function FAQ() {
  const [openKey, setOpenKey] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        body="Grouped by who's asking — parents, students, and prospective staff."
      />

      <section className="mx-auto max-w-3xl px-6 pb-20 lg:px-10 lg:pb-28">
        {faqGroups.map((g) => (
          <div key={g.group} className="mb-10">
            <h2 className="mb-4 font-display text-xl text-ink">{g.group}</h2>
            <div className="space-y-3">
              {g.items.map((item) => {
                const key = g.group + item.q
                const open = openKey === key
                return (
                  <div key={key} className="rounded-xl border border-line">
                    <button
                      onClick={() => setOpenKey(open ? null : key)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left"
                      aria-expanded={open}
                    >
                      <span className="text-sm font-medium text-ink">{item.q}</span>
                      <span className={`text-ink-faint transition-transform ${open ? 'rotate-45' : ''}`}>+</span>
                    </button>
                    {open && (
                      <p className="px-5 pb-4 text-sm leading-relaxed text-ink-muted">{item.a}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  )
}
