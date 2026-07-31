import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

export default function AdminProfile() {
  const [name, setName] = useState('Amara Nwosu')
  const [email, setEmail] = useState('a.nwosu@rapheal.academy')
  const [saved, setSaved] = useState(false)

  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Profile" title="Your profile & access">
      <form onSubmit={(e) => { e.preventDefault(); setSaved(true) }} className="max-w-md space-y-4">
        <div>
          <label className="mb-1 block text-xs text-ink-faint">Full name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink focus:outline-none" />
        </div>
        <div>
          <label className="mb-1 block text-xs text-ink-faint">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink focus:outline-none" />
        </div>
        <div>
          <label className="mb-1 block text-xs text-ink-faint">Access level</label>
          <input value="Super Admin" disabled className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-muted" />
        </div>
        <button type="submit" className="btn-primary">Save changes</button>
        {saved && <p className="font-mono text-xs text-accent">✓ Profile updated</p>}
      </form>
    </PortalPage>
  )
}
