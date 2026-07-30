import { useState, type FormEvent } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

const info = [
  { label: 'Address', value: '12 Kingsway Road, Lekki, Lagos, Nigeria' },
  { label: 'Phone', value: '+234 801 234 5678' },
  { label: 'Email', value: 'admissions@rapheal.academy' },
  { label: 'Office hours', value: 'Mon–Fri, 8:00 AM – 4:00 PM' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero eyebrow="Contact Us" title="Talk to the school office" />

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="grid gap-8 lg:grid-cols-[1fr,1.1fr]">
          <div>
            <div className="space-y-5">
              {info.map((i) => (
                <div key={i.label} className="rounded-xl border border-line px-5 py-4">
                  <p className="eyebrow">{i.label}</p>
                  <p className="mt-1 text-sm text-ink">{i.value}</p>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="mt-5 aspect-video overflow-hidden rounded-xl border border-line">
              <iframe
                title="Rapheal Academy location"
                className="h-full w-full grayscale invert-0 dark:invert"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Lekki%2C%20Lagos%2C%20Nigeria&output=embed"
              />
            </div>
          </div>

          <div className="glass rounded-2xl p-7">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <p className="font-display text-xl text-ink">Message sent</p>
                <p className="mt-2 text-sm text-ink-muted">The school office will respond within 1–2 working days.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required placeholder="Full name" className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
                  <input required type="email" placeholder="Email address" className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
                </div>
                <input placeholder="Subject" className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
                <textarea required rows={5} placeholder="Your message" className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none" />
                <button type="submit" className="btn-primary w-full sm:w-auto">Send message</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
