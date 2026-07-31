import { useState } from 'react'
import PortalPage from '@/components/PortalPage'

const initialToggles = [
  { key: 'newEnrollment', label: 'Allow new online applications', on: true },
  { key: 'parentMessaging', label: 'Allow parent-to-teacher messaging', on: true },
  { key: 'autoAttendanceAlerts', label: 'Auto-notify parents on absence', on: true },
  { key: 'examProctoring', label: 'Require proctoring for online exams', on: false },
]

export default function AdminSettings() {
  const [toggles, setToggles] = useState(initialToggles)
  const flip = (key: string) => setToggles((t) => t.map((x) => (x.key === key ? { ...x, on: !x.on } : x)))

  return (
    <PortalPage roleLabel="Admin" backTo="/admin" eyebrow="Settings" title="Global system settings">
      <div className="max-w-xl divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {toggles.map((t) => (
          <div key={t.key} className="flex items-center justify-between bg-surface px-5 py-4">
            <p className="text-sm text-ink">{t.label}</p>
            <button
              onClick={() => flip(t.key)}
              className={`relative h-6 w-11 rounded-full transition-colors ${t.on ? 'bg-accent' : 'bg-line'}`}
              aria-pressed={t.on}
            >
              <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${t.on ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </button>
          </div>
        ))}
      </div>
    </PortalPage>
  )
}
