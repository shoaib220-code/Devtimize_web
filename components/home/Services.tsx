'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Globe, Smartphone, Bot, Plug, Cloud, Wrench } from 'lucide-react';
import services from '@/content/data/services.json';

const ICONS: Record<string, typeof Globe> = {
  'web-development': Globe,
  'mobile-desktop': Smartphone,
  'ai-automation': Bot,
  'apis-integrations': Plug,
  'cloud-devops': Cloud,
  maintenance: Wrench,
};

const THEMES = [
  { card: 'bg-ink text-paper', sub: 'text-paper/65', chip: 'border-white/20 text-paper/80', num: 'text-signal', icon: 'bg-signal text-white' },
  { card: 'bg-signal text-white', sub: 'text-white/85', chip: 'border-white/40 text-white', num: 'text-ink', icon: 'bg-ink text-paper' },
  { card: 'bg-teal text-paper', sub: 'text-paper/80', chip: 'border-white/30 text-paper', num: 'text-signal', icon: 'bg-paper text-teal' },
  { card: 'bg-card text-ink border border-line', sub: 'text-muted', chip: 'border-line text-muted', num: 'text-signal', icon: 'bg-ink text-paper' },
  { card: 'bg-ink-3 text-paper', sub: 'text-paper/65', chip: 'border-white/20 text-paper/80', num: 'text-signal', icon: 'bg-signal text-white' },
  { card: 'bg-paper-2 text-ink border border-line', sub: 'text-muted', chip: 'border-line text-muted', num: 'text-signal', icon: 'bg-teal text-paper' },
];

function StackCard({ s, i, n }: { s: (typeof services)[number]; i: number; n: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (n - i) * 0.035]);
  const t = THEMES[i % THEMES.length];
  const Icon = ICONS[s.slug] ?? Globe;

  return (
    <div ref={ref} className="h-[78svh] md:h-[85svh]">
      <div className="sticky" style={{ top: `calc(5.5rem + ${i * 0.9}rem)` }}>
        <motion.article style={{ scale }} className={`origin-top overflow-hidden rounded-[2rem] p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] md:p-12 ${t.card}`}>
          <div className="grid gap-8 md:grid-cols-[auto_1fr] md:gap-14">
            <div className="flex items-start justify-between gap-4 md:flex-col">
              <span className={`font-display text-7xl font-bold leading-none md:text-9xl ${t.num}`}>{String(i + 1).padStart(2, '0')}</span>
              <span className={`grid h-14 w-14 place-items-center rounded-2xl ${t.icon}`}><Icon size={26} /></span>
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold md:text-5xl">{s.title}</h3>
              <p className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${t.sub}`}>{s.desc}</p>
              <ul className="mt-6 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
                {s.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-center gap-2"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-70" />{f}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {s.stack.slice(0, 4).map((x) => (
                    <span key={x} className={`rounded-full border px-3 py-1 font-mono text-xs ${t.chip}`}>{x}</span>
                  ))}
                </div>
                <Link href={`/services/${s.slug}`} className="group inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline">
                  Explore <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section className="bg-paper pb-24 pt-8">
      <div className="container-x">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal-deep">What we do</p>
        <h2 className="font-display max-w-3xl text-4xl font-bold md:text-6xl">Everything from first sketch to live and supported.</h2>
        <div className="mt-12">
          {services.map((s, i) => (
            <StackCard key={s.slug} s={s} i={i} n={services.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
