import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { IntroFX } from '@/components/seo/IntroFX';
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
      <IntroFX />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-signal/70" aria-hidden="true" />
      <header className="relative mx-auto max-w-7xl px-4 pb-14 pt-32 sm:px-6 md:px-12 md:pb-20 md:pt-40">
        <Breadcrumbs trail={trail} className="intro-in mb-8" />
        {kicker && <span className="intro-in mb-4 block font-mono text-[11px] uppercase tracking-[0.25em] text-signal">{kicker}</span>}
        <h1 className="font-display mb-6 max-w-4xl text-3xl font-bold leading-[1.05] sm:text-4xl md:text-6xl">{h1.split(' ').map((w, i) => <span key={i} className="wrd"><span style={{ animationDelay: `${150 + i * 70}ms` }}>{w}</span>{' '}</span>)}</h1>
        {children && <div className="intro-in intro-late max-w-3xl space-y-4 text-lg leading-relaxed text-text-secondary">{children}</div>}
      </header>
      <div className="marquee relative overflow-hidden border-t border-white/10 py-3 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/40" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[0, 1].map((k) => <span key={k} className="flex gap-10">{['Websites', 'Apps', 'AI automation', 'SEO', 'Cloud', 'APIs', 'Support', 'Websites', 'Apps', 'AI automation', 'SEO', 'Cloud', 'APIs', 'Support'].map((t, i) => <span key={i}>{t} <span className="text-signal">/</span></span>)}</span>)}
        </div>
      </div>
    </div>
  );
}
