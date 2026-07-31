import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

export default function TeacherProfile() {
  const [name, setName] = useState('Chidi Okonkwo')
  const [email, setEmail] = useState('c.okonkwo@rapheal.academy')
  const [phone, setPhone] = useState('+234 802 345 6789')
  const [saved, setSaved] = useState(false)

  return (
    <PortalPage roleLabel="Teacher" backTo="/teacher" eyebrow="Profile" title="Your profile">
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
          <label className="mb-1 block text-xs text-ink-faint">Phone</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink focus:outline-none" />
        </div>
        <div>
          <label className="mb-1 block text-xs text-ink-faint">Department</label>
          <input value="Mathematics" disabled className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-muted" />
        </div>
        <button type="submit" className="btn-primary">Save changes</button>
        {saved && <p className="font-mono text-xs text-accent">✓ Profile updated</p>}
      </form>
    </PortalPage>
  )
}
