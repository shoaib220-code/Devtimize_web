import Link from 'next/link';
import type { ReactNode } from 'react';
import { SplitWords } from '@/components/Reveal';

/** Dark page header with a soft liquid glow, shared by every inner page. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs?: { name: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden bg-ink pb-16 pt-32 text-paper md:pb-24 md:pt-44">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="rules absolute inset-0" /><div className="absolute inset-x-0 bottom-0 h-px bg-signal/70" />
      </div>
      <div className="container-x relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-paper/60">
            <Link href="/" className="hover:text-paper">Home</Link>
            {crumbs.map((c) => (
              <span key={c.name}>
                {' / '}
                {c.href ? <Link href={c.href} className="hover:text-paper">{c.name}</Link> : <span className="text-paper/90">{c.name}</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-signal">{eyebrow}</p>}
        <h1 className="font-display max-w-4xl text-4xl font-bold leading-[1.02] sm:text-6xl md:text-7xl">
          <SplitWords text={title} delay={0.1} />
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">{lead}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
