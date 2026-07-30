import { useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { useAuth, type Role } from '@/context/AuthContext'

const roles: { role: Role; title: string; body: string }[] = [
  { role: 'admin', title: 'Admin', body: 'Run the whole school — staff, students, classes and system settings.' },
  { role: 'teacher', title: 'Teacher', body: 'Plan lessons, take attendance, grade work for your own classes.' },
  { role: 'student', title: 'Student', body: 'See classes, submit assignments, sit exams and track results.' },
  { role: 'parent', title: 'Parent', body: 'Follow your child\u2019s attendance, grades and messages.' },
]

export default function Login() {
  const [selected, setSelected] = useState<Role | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!selected) return
    // Demo-only auth: any credentials sign the chosen role in.
    login(selected)
    navigate(`/${selected}`)
  }

  return (
    <div className="flex min-h-screen flex-col bg-void">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-6 pt-32 pb-20 lg:pt-40">
        <div className="w-full max-w-md">
          <div className="text-center">
            <span className="eyebrow">Sign in</span>
            <h1 className="mt-4 font-display text-3xl text-ink">Choose your portal</h1>
            <p className="mt-2 text-sm text-ink-muted">Select your role, then sign in to continue.</p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {roles.map((r) => (
              <button
                key={r.role}
                type="button"
                onClick={() => setSelected(r.role)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  selected === r.role
                    ? 'border-accent bg-accent/10'
                    : 'border-line hover:border-accent/40'
                }`}
              >
                <p className="font-display text-base text-ink">{r.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{r.body}</p>
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <input
              type="email"
              required
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            />
            <button
              type="submit"
              disabled={!selected}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-40"
            >
              {selected ? `Sign in as ${roles.find((r) => r.role === selected)?.title}` : 'Select a role above'}
            </button>
          </form>

          <p className="mt-6 text-center font-mono text-xs text-ink-faint">
            Demo mode — any email &amp; password signs you into the selected role.
          </p>
          <p className="mt-4 text-center text-sm text-ink-muted">
            Need an account? <Link to="/admissions" className="text-accent hover:underline">Apply as a student</Link> or{' '}
            <Link to="/careers" className="text-accent hover:underline">apply to join staff</Link>.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
