'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Globe, Smartphone, Bot, Plug, Cloud, Wrench } from 'lucide-react';

type Service = { slug: string; title: string; desc: string; stack: string[]; features: string[] };

const ICONS: Record<string, typeof Globe> = {
  'web-development': Globe,
  'mobile-desktop': Smartphone,
  'ai-automation': Bot,
  'apis-integrations': Plug,
  'cloud-devops': Cloud,
  maintenance: Wrench,
};

const THEMES = [
  { card: 'bg-ink text-paper', sub: 'text-paper/70', chip: 'border-white/20 text-paper/80', num: 'text-signal', icon: 'bg-signal text-white', panel: 'bg-white/10', tick: 'text-signal' },
  { card: 'bg-signal text-white', sub: 'text-white/85', chip: 'border-white/40 text-white', num: 'text-ink', icon: 'bg-ink text-paper', panel: 'bg-ink/90 text-paper', tick: 'text-signal' },
  { card: 'bg-teal text-paper', sub: 'text-paper/80', chip: 'border-white/30 text-paper', num: 'text-signal', icon: 'bg-paper text-teal', panel: 'bg-ink/60', tick: 'text-signal' },
  { card: 'bg-card text-ink border border-line', sub: 'text-muted', chip: 'border-line text-muted', num: 'text-signal', icon: 'bg-ink text-paper', panel: 'bg-ink text-paper', tick: 'text-signal' },
  { card: 'bg-ink-3 text-paper', sub: 'text-paper/70', chip: 'border-white/20 text-paper/80', num: 'text-signal', icon: 'bg-signal text-white', panel: 'bg-white/10', tick: 'text-signal' },
  { card: 'bg-paper-2 text-ink border border-line', sub: 'text-muted', chip: 'border-line text-muted', num: 'text-signal', icon: 'bg-teal text-paper', panel: 'bg-ink text-paper', tick: 'text-signal' },
];

function StackCard({ s, i, n }: { s: Service; i: number; n: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (n - i) * 0.03]);
  // The shrink-on-scroll only suits the desktop layout; on phones the wrapper has no box (display: contents).
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const t = THEMES[i % THEMES.length];
  const Icon = ICONS[s.slug] ?? Globe;

  // Desktop: each card sits in its own viewport-tall slot. Phones: the wrapper disappears (display: contents) so all
  // cards share one parent; each stays pinned and the next slides over it, with a spacer providing the scroll distance.
  return (
    <div ref={ref} className="max-md:contents md:h-[100svh]">
      <div className="sticky" style={{ top: `calc(5.5rem + ${i * 0.9}rem)` }}>
        <motion.article style={wide ? { scale } : undefined} className={`origin-top overflow-hidden rounded-[2rem] p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] md:p-12 ${t.card}`}>
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className={`font-display text-6xl font-bold leading-none md:text-8xl ${t.num}`}>{String(i + 1).padStart(2, '0')}</span>
                <span className={`grid h-14 w-14 place-items-center rounded-2xl ${t.icon}`}><Icon size={26} /></span>
              </div>
              <h2 className="font-display mt-5 text-3xl font-bold md:text-5xl">{s.title}</h2>
              <p className={`mt-4 max-w-xl text-base leading-relaxed md:text-lg ${t.sub}`}>{s.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.stack.map((x) => <li key={x} className={`rounded-full border px-3 py-1 font-mono text-xs ${t.chip}`}>{x}</li>)}
              </ul>
              <Link href={`/services/${s.slug}`} className="group mt-7 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline">
                Learn more <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className={`rounded-2xl p-6 md:p-7 ${t.panel}`}>
              <h3 className="font-display text-xl font-bold">What we deliver</h3>
              <ul className="mt-4 space-y-2.5 text-sm md:text-base">
                {s.features.map((f) => <li key={f} className="flex gap-3 opacity-90"><CheckCircle2 size={19} className={`mt-0.5 shrink-0 ${t.tick}`} />{f}</li>)}
              </ul>
            </div>
          </div>
        </motion.article>
      </div>
      {/* Scroll distance between cards on phones, so each is pinned for a while before the next one covers it. */}
      {i < n - 1 && <div aria-hidden="true" className="h-[34svh] md:hidden" />}
    </div>
  );
}

/** Services as a stack of full cards: scroll and each next card slides up over the previous one, which shrinks back. */
export function ServiceStack({ services }: { services: Service[] }) {
  return (
    <div data-no-reveal>
      {services.map((s, i) => <StackCard key={s.slug} s={s} i={i} n={services.length} />)}
    </div>
  );
}
