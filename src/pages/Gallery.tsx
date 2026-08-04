import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import { wm, schoolPhotos } from '@/lib/wikimedia'

const categories = ['All', 'Classrooms', 'Laboratories', 'Sports', 'Library', 'Activities'] as const

const items: { cat: (typeof categories)[number]; label: string; file: string }[] = [
  { cat: 'Classrooms', label: 'A Secondary classroom in session', file: schoolPhotos.classroom1 },
  { cat: 'Laboratories', label: 'Physics practical in progress', file: schoolPhotos.scienceLab },
  { cat: 'Sports', label: 'The football field on match day', file: schoolPhotos.footballField1 },
  { cat: 'Library', label: 'Quiet reading time in the library', file: schoolPhotos.library1 },
  { cat: 'Activities', label: 'Cultural day performance', file: schoolPhotos.culturalDay },
  { cat: 'Classrooms', label: 'A well-lit classroom', file: schoolPhotos.classroom2 },
  { cat: 'Laboratories', label: 'Students in the ICT lab', file: schoolPhotos.ictLab },
  { cat: 'Sports', label: 'Football field, wide view', file: schoolPhotos.footballField2 },
  { cat: 'Library', label: 'Students reading at the library tables', file: schoolPhotos.library2 },
  { cat: 'Activities', label: 'Founders\u2019 Day assembly', file: schoolPhotos.culturalDay },
  { cat: 'Classrooms', label: 'Students learning together', file: schoolPhotos.classroom3 },
  { cat: 'Sports', label: 'The school swimming pool', file: schoolPhotos.swimmingPool },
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
                src={wm(item.file, 700)}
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
          Representative school photography from Wikimedia Commons contributors (CC BY / CC BY-SA), shown
          as a placeholder — swap in real Rapheal Academy photos under /public/gallery whenever ready.
        </p>
      </section>

      <Footer />
    </div>
  )
}
