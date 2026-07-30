interface PageHeroProps {
  eyebrow: string
  title: string
  body?: string
}

export default function PageHero({ eyebrow, title, body }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 lg:pt-44 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
        <span className="eyebrow inline-block animate-fadeUp">{eyebrow}</span>
        <h1
          className="mt-5 animate-fadeUp font-display text-4xl leading-[1.1] text-ink sm:text-5xl"
          style={{ animationDelay: '80ms' }}
        >
          {title}
        </h1>
        {body && (
          <p
            className="mx-auto mt-5 max-w-xl animate-fadeUp text-base leading-relaxed text-ink-muted"
            style={{ animationDelay: '160ms' }}
          >
            {body}
          </p>
        )}
      </div>
    </section>
  )
}
