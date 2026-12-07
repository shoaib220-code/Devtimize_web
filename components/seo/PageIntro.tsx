import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import type { Crumb } from '@/lib/seo';

/** Server-rendered page header: breadcrumbs, the page's single H1 and an intro paragraph, on the dark band. */
export function PageIntro({
  kicker,
  h1,
  children,
  trail,
}: {
  kicker?: string;
  h1: string;
  children?: ReactNode;
  trail: Crumb[];
}) {
  return (
    <div className="on-dark grain relative overflow-hidden bg-ink">
      <div className="rules pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-signal/70" aria-hidden="true" />
      <header className="relative mx-auto max-w-7xl px-4 pb-14 pt-32 sm:px-6 md:px-12 md:pb-20 md:pt-40">
        <Breadcrumbs trail={trail} className="mb-8" />
        {kicker && <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.25em] text-signal">{kicker}</span>}
        <h1 className="font-display mb-6 max-w-4xl text-3xl font-bold leading-[1.05] sm:text-4xl md:text-6xl">{h1}</h1>
        {children && <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-text-secondary">{children}</div>}
      </header>
    </div>
  );
}
