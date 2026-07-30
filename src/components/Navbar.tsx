import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from '@/components/ThemeToggle'
import SearchModal from '@/components/SearchModal'

const primaryLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/news', label: 'News & Events' },
  { to: '/contact', label: 'Contact' },
]

const moreLinks = [
  { to: '/gallery', label: 'Gallery' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/careers', label: 'Careers' },
  { to: '/faq', label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false)
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors ${isActive ? 'text-accent' : 'text-ink-muted hover:text-ink'}`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-void/85 border-b border-line backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-md border border-line bg-surface font-display text-sm text-accent">
            R
          </span>
          <span className="font-display text-lg tracking-tight text-ink">Rapheal Academy</span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {primaryLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}

          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen((v) => !v)}
              className="flex items-center gap-1 text-sm text-ink-muted transition-colors hover:text-ink"
              aria-expanded={moreOpen}
            >
              More
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`}>
                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {moreOpen && (
              <div className="glass absolute right-0 top-8 w-44 rounded-xl p-2 shadow-xl">
                {moreLinks.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    onClick={() => setMoreOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink"
                  >
                    {l.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <SearchModal />
          <ThemeToggle />
          <Link to="/login" className="text-sm text-ink-muted hover:text-ink">
            Login
          </Link>
          <Link to="/admissions" className="btn-primary !px-5 !py-2.5 text-xs">
            Apply Now
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <SearchModal />
          <ThemeToggle />
          <button
            className="grid h-9 w-9 place-items-center rounded-md border border-line text-ink"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="font-mono text-xs">{open ? '✕' : '≡'}</span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-line bg-void/95 px-6 py-5 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-4">
            {[...primaryLinks, ...moreLinks].map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-sm text-ink-muted hover:text-ink"
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-line pt-4">
              <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost flex-1 !py-2.5 text-xs">
                Login
              </Link>
              <Link to="/admissions" onClick={() => setOpen(false)} className="btn-primary flex-1 !py-2.5 text-xs">
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
