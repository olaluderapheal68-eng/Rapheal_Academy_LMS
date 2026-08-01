// Custom on-brand illustrations standing in for real campus photography.
// I can't safely hotlink external stock photos into a downloadable codebase
// (no reliable way to guarantee the links stay valid), so these are drawn
// in the site's own violet/gold palette instead. Swap the <img> markup in
// Gallery.tsx / Facilities.tsx for real photos under /public/gallery once
// the school has them — same layout, just a different src.

export type CampusScene =
  | 'classroom' | 'lab' | 'ictlab' | 'library'
  | 'sports' | 'hostel' | 'transport' | 'activities' | 'pool'

export default function CampusIllustration({ scene, className }: { scene: CampusScene; className?: string }) {
  const common = 'h-full w-full'
  switch (scene) {
    case 'classroom':
      return (
        <svg viewBox="0 0 200 200" className={`${common} ${className ?? ''}`}>
          <rect width="200" height="200" fill="rgb(var(--surface))" />
          <rect x="20" y="20" width="160" height="60" rx="4" fill="rgb(var(--accent) / 0.16)" />
          <rect x="30" y="30" width="60" height="34" fill="rgb(var(--accent) / 0.35)" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect key={`${r}-${c}`} x={20 + c * 42} y={100 + r * 30} width="30" height="18" rx="2" fill="rgb(var(--accent-gold) / 0.25)" />
            )),
          )}
        </svg>
      )
    case 'lab':
      return (
        <svg viewBox="0 0 200 200" className={`${common} ${className ?? ''}`}>
          <rect width="200" height="200" fill="rgb(var(--surface))" />
          <rect x="20" y="120" width="160" height="14" fill="rgb(var(--accent) / 0.2)" />
          <path d="M85 40h30v40l20 60a8 8 0 01-7 12H72a8 8 0 01-7-12l20-60V40z" fill="rgb(var(--accent) / 0.3)" stroke="rgb(var(--accent))" strokeWidth="2" />
          <circle cx="100" cy="120" r="10" fill="rgb(var(--accent-gold) / 0.5)" />
          <rect x="40" y="60" width="14" height="60" rx="3" fill="rgb(var(--accent-gold) / 0.25)" />
          <rect x="146" y="70" width="14" height="50" rx="3" fill="rgb(var(--accent-gold) / 0.25)" />
        </svg>
      )
    case 'ictlab':
      return (
        <svg viewBox="0 0 200 200" className={`${common} ${className ?? ''}`}>
          <rect width="200" height="200" fill="rgb(var(--surface))" />
          {[0, 1, 2].map((c) => (
            <g key={c} transform={`translate(${30 + c * 55},60)`}>
              <rect width="42" height="30" rx="3" fill="rgb(var(--accent) / 0.28)" />
              <rect x="16" y="30" width="10" height="10" fill="rgb(var(--accent) / 0.2)" />
              <rect x="4" y="42" width="34" height="4" rx="2" fill="rgb(var(--accent-gold) / 0.4)" />
            </g>
          ))}
          <rect x="20" y="130" width="160" height="8" fill="rgb(var(--line))" />
        </svg>
      )
    case 'library':
      return (
        <svg viewBox="0 0 200 200" className={`${common} ${className ?? ''}`}>
          <rect width="200" height="200" fill="rgb(var(--surface))" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={20 + i * 32} y="40" width="24" height="90" fill={i % 2 ? 'rgb(var(--accent) / 0.25)' : 'rgb(var(--accent-gold) / 0.3)'} />
          ))}
          <rect x="10" y="130" width="180" height="10" fill="rgb(var(--line))" />
        </svg>
      )
    case 'sports':
      return (
        <svg viewBox="0 0 200 200" className={`${common} ${className ?? ''}`}>
          <rect width="200" height="200" fill="rgb(var(--surface))" />
          <rect x="10" y="70" width="180" height="70" fill="rgb(var(--accent) / 0.12)" />
          <rect x="10" y="70" width="180" height="70" fill="none" stroke="rgb(var(--accent))" strokeWidth="2" />
          <line x1="100" y1="70" x2="100" y2="140" stroke="rgb(var(--accent))" strokeWidth="2" />
          <circle cx="100" cy="105" r="18" fill="none" stroke="rgb(var(--accent))" strokeWidth="2" />
          <circle cx="100" cy="105" r="6" fill="rgb(var(--accent-gold) / 0.6)" />
        </svg>
      )
    case 'hostel':
      return (
        <svg viewBox="0 0 200 200" className={`${common} ${className ?? ''}`}>
          <rect width="200" height="200" fill="rgb(var(--surface))" />
          <rect x="30" y="60" width="140" height="90" rx="4" fill="rgb(var(--accent) / 0.18)" />
          <polygon points="20,60 100,20 180,60" fill="rgb(var(--accent-gold) / 0.3)" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={45 + i * 30} y="90" width="18" height="24" fill="rgb(var(--surface))" stroke="rgb(var(--accent))" strokeWidth="1.5" />
          ))}
        </svg>
      )
    case 'transport':
      return (
        <svg viewBox="0 0 200 200" className={`${common} ${className ?? ''}`}>
          <rect width="200" height="200" fill="rgb(var(--surface))" />
          <rect x="20" y="70" width="160" height="50" rx="8" fill="rgb(var(--accent-gold) / 0.35)" stroke="rgb(var(--accent-gold))" strokeWidth="2" />
          <rect x="35" y="80" width="24" height="18" fill="rgb(var(--surface))" />
          <rect x="70" y="80" width="24" height="18" fill="rgb(var(--surface))" />
          <rect x="105" y="80" width="24" height="18" fill="rgb(var(--surface))" />
          <circle cx="55" cy="128" r="10" fill="rgb(var(--ink))" />
          <circle cx="150" cy="128" r="10" fill="rgb(var(--ink))" />
        </svg>
      )
    case 'activities':
      return (
        <svg viewBox="0 0 200 200" className={`${common} ${className ?? ''}`}>
          <rect width="200" height="200" fill="rgb(var(--surface))" />
          {[[60, 60], [100, 40], [140, 65], [80, 100], [120, 105]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="16" fill={i % 2 ? 'rgb(var(--accent) / 0.3)' : 'rgb(var(--accent-gold) / 0.35)'} />
          ))}
          <rect x="30" y="140" width="140" height="8" fill="rgb(var(--line))" />
        </svg>
      )
    case 'pool':
      return (
        <svg viewBox="0 0 200 200" className={`${common} ${className ?? ''}`}>
          <rect width="200" height="200" fill="rgb(var(--surface))" />
          <rect x="20" y="70" width="160" height="70" rx="6" fill="rgb(var(--accent) / 0.25)" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${30 + i * 40} 90 q10 10 0 20 q-10 10 0 20`} fill="none" stroke="rgb(var(--accent))" strokeWidth="2" />
          ))}
        </svg>
      )
  }
}
