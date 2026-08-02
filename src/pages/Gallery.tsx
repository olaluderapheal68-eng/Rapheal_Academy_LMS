import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

const categories = ['All', 'Classrooms', 'Laboratories', 'Sports', 'Library', 'Activities'] as const

// Real photographs from Lorem Picsum (a stable stock-photo placeholder
// service — actual photography, not illustrations). Each seed is fixed so
// the same photo always shows for the same slot. Swap any `src` for a real
// campus photo under /public/gallery/ whenever you have one — same markup.
const items: { cat: (typeof categories)[number]; label: string; seed: string }[] = [
  { cat: 'Classrooms', label: 'Primary 4 classroom', seed: 'rapheal-classroom-1' },
  { cat: 'Laboratories', label: 'Chemistry lab practical', seed: 'rapheal-lab-1' },
  { cat: 'Sports', label: 'Inter-house football final', seed: 'rapheal-sports-1' },
  { cat: 'Library', label: 'Senior reading room', seed: 'rapheal-library-1' },
  { cat: 'Activities', label: 'Cultural day parade', seed: 'rapheal-activities-1' },
  { cat: 'Classrooms', label: 'Nursery play corner', seed: 'rapheal-classroom-2' },
  { cat: 'Laboratories', label: 'ICT lab, Secondary block', seed: 'rapheal-lab-2' },
  { cat: 'Sports', label: 'Athletics training', seed: 'rapheal-sports-2' },
  { cat: 'Library', label: 'Junior library corner', seed: 'rapheal-library-2' },
  { cat: 'Activities', label: 'Founders\u2019 Day assembly', seed: 'rapheal-activities-2' },
  { cat: 'Classrooms', label: 'Secondary literature class', seed: 'rapheal-classroom-3' },
  { cat: 'Sports', label: 'Swimming lessons', seed: 'rapheal-sports-3' },
]

export default function Gallery() {
  const [active, setActive] = useState<(typeof categories)[number]>('All')
  const filtered = active === 'All' ? items : items.filter((i) => i.cat === active)

  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <PageHero
        eyebrow="Gallery"
        title="Campus life, in pictures"
        body="Classrooms, labs, sports and the everyday moments in between. Filter by category below."
      />

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                active === c
                  ? 'border-accent bg-accent text-white'
                  : 'border-line text-ink-muted hover:text-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item, i) => (
            <figure key={item.label + i} className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-surface">
              <img
                src={`https://picsum.photos/seed/${item.seed}/600/600`}
                alt={item.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-void/70 px-3 py-2 text-[11px] text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 font-mono text-xs text-ink-faint">
          Stock photography shown as a placeholder — swap in real campus photos under /public/gallery
          whenever they're ready; the layout and captions already expect that.
        </p>
      </section>

      <Footer />
    </div>
  )
}
