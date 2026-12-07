import testimonials from '@/content/data/testimonials.json';

/** Slow, endless strip of client quotes. Duplicated once so the CSS marquee loops seamlessly. */
export function Reviews() {
  const items = testimonials.items;
  return (
    <section className="overflow-hidden bg-paper-2 py-20 md:py-28" aria-label="Client testimonials">
      <div className="container-x mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal-deep">Kind words</p>
        <h2 className="font-display max-w-3xl text-4xl font-bold md:text-5xl">What clients say about working with us.</h2>
      </div>
      <div className="marquee">
        <ul className="marquee-track flex w-max gap-5 px-3">
          {[...items, ...items].map((t, i) => (
            <li key={i} className="w-[22rem] shrink-0 rounded-3xl border border-line bg-card p-7" aria-hidden={i >= items.length}>
              <p className="text-signal" aria-label={`${t.stars} out of 5 stars`}>{'★'.repeat(t.stars)}</p>
              <p className="mt-3 line-clamp-5 text-lg leading-relaxed">“{t.text}”</p>
              <p className="font-display mt-5 font-semibold">{t.name}</p>
              <p className="text-sm text-muted">{t.sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
