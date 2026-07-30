import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

const columns = [
  {
    title: 'School',
    links: [
      { to: '/about', label: 'About Us' },
      { to: '/academics', label: 'Academics' },
      { to: '/admissions', label: 'Admissions' },
      { to: '/careers', label: 'Careers' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { to: '/news', label: 'News & Events' },
      { to: '/gallery', label: 'Gallery' },
      { to: '/facilities', label: 'Facilities' },
      { to: '/faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { to: '/terms', label: 'Terms' },
      { to: '/privacy', label: 'Privacy' },
      { to: '/contact', label: 'Contact Us' },
      { to: '/login', label: 'Login' },
    ],
  },
]

const socials = [
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'X', href: 'https://x.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="border-t border-line bg-void-soft">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-10 border-b border-line pb-12 md:grid-cols-[1.2fr,1fr]">
          <div>
            <span className="eyebrow">Stay in the loop</span>
            <h3 className="mt-3 font-display text-2xl text-ink">Get news &amp; events in your inbox</h3>
            <p className="mt-2 max-w-md text-sm text-ink-muted">
              Term dates, admissions deadlines and school announcements — no spam.
            </p>
          </div>
          <form onSubmit={onSubscribe} className="flex flex-col items-start justify-center gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full border border-line bg-surface px-5 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none sm:w-64"
            />
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Subscribe
            </button>
          </form>
        </div>
        {subscribed && (
          <p className="pt-3 font-mono text-xs text-accent-gold">Thanks — you&rsquo;re on the list.</p>
        )}

        <div className="mt-12 grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-md border border-line bg-surface font-display text-sm text-accent">
                R
              </span>
              <span className="font-display text-lg text-ink">Rapheal Academy</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              12 Kingsway Road, Lekki, Lagos, Nigeria
            </p>
            <p className="mt-2 text-sm text-ink-muted">+234 801 234 5678 · admissions@rapheal.academy</p>
            <p className="mt-2 text-sm text-ink-muted">Office hours: Mon–Fri, 8:00 AM – 4:00 PM</p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-8 w-8 place-items-center rounded-full border border-line text-xs text-ink-muted transition-colors hover:border-accent/60 hover:text-ink"
                  aria-label={s.label}
                >
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="eyebrow mb-4">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-ink-muted transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-faint md:flex-row md:items-center">
          <p className="font-mono">© {new Date().getFullYear()} Rapheal Academy. All rights reserved.</p>
          <p className="font-mono">Term 2 · Session 2025/2026</p>
        </div>
      </div>
    </footer>
  )
}
