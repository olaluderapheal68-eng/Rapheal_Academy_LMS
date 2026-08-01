import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import CampusIllustration, { type CampusScene } from '@/components/CampusIllustration'

const categories = ['All', 'Classrooms', 'Laboratories', 'Sports', 'Library', 'Activities'] as const

const items: { cat: (typeof categories)[number]; label: string; scene: CampusScene }[] = [
  { cat: 'Classrooms', label: 'Primary 4 classroom', scene: 'classroom' },
  { cat: 'Laboratories', label: 'Chemistry lab practical', scene: 'lab' },
  { cat: 'Sports', label: 'Inter-house football final', scene: 'sports' },
  { cat: 'Library', label: 'Senior reading room', scene: 'library' },
  { cat: 'Activities', label: 'Cultural day parade', scene: 'activities' },
  { cat: 'Classrooms', label: 'Nursery play corner', scene: 'classroom' },
  { cat: 'Laboratories', label: 'ICT lab, Secondary block', scene: 'ictlab' },
  { cat: 'Sports', label: 'Athletics training', scene: 'sports' },
  { cat: 'Library', label: 'Junior library corner', scene: 'library' },
  { cat: 'Activities', label: 'Founders\u2019 Day assembly', scene: 'activities' },
  { cat: 'Classrooms', label: 'Secondary literature class', scene: 'classroom' },
  { cat: 'Sports', label: 'Swimming lessons', scene: 'pool' },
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
            <figure key={item.label + i} className="group relative aspect-square overflow-hidden rounded-xl border border-line">
              <CampusIllustration scene={item.scene} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-void/70 px-3 py-2 text-[11px] text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 font-mono text-xs text-ink-faint">
          Illustrated placeholders shown in the site's own palette — swap in real campus photography under
          /public/gallery whenever it's ready; the layout and captions already expect that.
        </p>
      </section>

      <Footer />
    </div>
  )
}
