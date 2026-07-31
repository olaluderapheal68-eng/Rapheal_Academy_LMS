import PortalPage from '@/components/PortalPage'

const tools = [
  { title: 'Message my class', body: 'Send an announcement to every parent and student in a class you teach.' },
  { title: 'Download roster', body: 'Export the current class list as a spreadsheet.' },
  { title: 'Seating chart', body: 'Arrange and print a seating plan for a selected class.' },
  { title: 'Behaviour note', body: 'Log a quick positive or corrective note tied to a student.' },
]

export default function TeacherClassTools() {
  return (
    <PortalPage
      roleLabel="Teacher"
      backTo="/teacher"
      eyebrow="Class tools"
      title="Own-class actions"
      body="These tools only ever apply to classes you're assigned to teach."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {tools.map((t) => (
          <button key={t.title} className="glass rounded-2xl p-6 text-left transition-all hover:-translate-y-1 hover:border-accent/40">
            <h3 className="font-display text-lg text-ink">{t.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t.body}</p>
          </button>
        ))}
      </div>
    </PortalPage>
  )
}
