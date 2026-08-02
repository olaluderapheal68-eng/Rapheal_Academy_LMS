import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

// Real photographs from Lorem Picsum (stable stock-photo placeholder
// service). Swap `seed` for a local file under /public/facilities/ when
// real campus photography is available — same <img> markup either way.
const facilities: { title: string; body: string; seed: string }[] = [
  { title: 'Modern classrooms', body: 'Air-conditioned rooms capped at 24 students, with interactive displays in every block.', seed: 'rapheal-fac-classroom' },
  { title: 'ICT labs', body: 'Two computing labs with a 1:2 device ratio and dedicated coding & robotics electives.', seed: 'rapheal-fac-ict' },
  { title: 'Science laboratories', body: 'Separate physics, chemistry and biology labs equipped for full WAEC/IGCSE practicals.', seed: 'rapheal-fac-lab' },
  { title: 'Library', body: 'A 12,000-volume collection plus a digital catalogue, open before and after school hours.', seed: 'rapheal-fac-library' },
  { title: 'Hostel', body: 'On-campus boarding for Secondary and College students, with resident house parents.', seed: 'rapheal-fac-hostel' },
  { title: 'Sports facilities', body: 'Full-size football pitch, basketball and volleyball courts, and a 25m swimming pool.', seed: 'rapheal-fac-sports' },
  { title: 'Transportation', body: 'School bus routes covering Lekki, Ajah, Victoria Island and the Lagos Mainland.', seed: 'rapheal-fac-transport' },
  { title: 'Health centre', body: 'A resident nurse and first-aid clinic on campus during all school hours.', seed: 'rapheal-fac-health' },
]

export default function Facilities() {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero
        eyebrow="Facilities"
        title="Built for the work that actually happens in a school day"
        body="Every facility below is on the main campus and included in standard tuition, unless noted otherwise."
      />

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f) => (
            <div key={f.title} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/${f.seed}/600/450`}
                  alt={f.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg text-ink">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{f.body}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 font-mono text-xs text-ink-faint">
          Stock photography shown as a placeholder — swap in real campus photos under /public/facilities
          whenever they're ready.
        </p>
      </section>

      <Footer />
    </div>
  )
}
