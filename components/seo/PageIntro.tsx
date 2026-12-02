import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import type { Crumb } from '@/lib/seo';

/** Server-rendered page header: breadcrumbs, the page's single H1 and an intro paragraph. */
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
    <header className="pt-32 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
      <Breadcrumbs trail={trail} className="mb-8" />
      {kicker && (
        <span className="font-mono text-[11px] text-acid-cyan tracking-[0.25em] uppercase block mb-4">{kicker}</span>
      )}
      <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-text-primary mb-6 max-w-4xl">{h1}</h1>
      {children && <div className="text-lg text-text-secondary leading-relaxed max-w-3xl space-y-4">{children}</div>}
    </header>
  );
}
