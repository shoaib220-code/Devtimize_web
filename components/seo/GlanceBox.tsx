import Link from 'next/link';

const fmt = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** "By Shoaib Liaqat, founder · Last updated: <date>". The author links to About; the date is a real <time>. */
export function Byline({ updated, className = '' }: { updated: string; className?: string }) {
  return (
    <p className={`text-sm text-text-muted ${className}`}>
      By{' '}
      <Link href="/about" rel="author" className="text-text-secondary hover:text-acid-cyan">
        Shoaib Liaqat
      </Link>
      , founder · Last updated: <time dateTime={updated}>{fmt(updated)}</time>
    </p>
  );
}

/** Plain-text summary box (a definition list, server-rendered) that people, search engines and AI assistants can quote. */
export function GlanceBox({ rows, updated }: { rows: [string, string][]; updated?: string }) {
  return (
    <section aria-label="At a glance" className="mb-16 max-w-4xl rounded-3xl border border-bg-stroke bg-bg-surface p-6 md:p-8">
      <h2 className="mb-5 font-mono text-[11px] uppercase tracking-[0.25em] text-acid-cyan">At a glance</h2>
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="font-semibold text-text-primary">{k}</dt>
            <dd className="text-text-secondary leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
      {updated && <Byline updated={updated} className="mt-6" />}
    </section>
  );
}
