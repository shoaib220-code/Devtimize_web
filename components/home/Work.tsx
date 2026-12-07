'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import portfolio from '@/content/data/portfolio.json';

const FEATURED = [
  'parker-electrical-solutions',
  'defence-cooling-centre',
  'aneel-dental-clinic',
  'chatbot-rag',
  'farm-house-restaurant',
  'trading-bot',
  'hector-the-barber',
  'apna-laptop',
];
type P = (typeof portfolio)[number];

function Card({ p, i }: { p: P; i: number }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });
  return (
    <Link
      href={`/projects/${p.slug}`}
      className="group block w-[82vw] max-w-[30rem] shrink-0 md:w-[30rem]"
      style={{ perspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}
    >
      <motion.div style={{ rotateX: srx, rotateY: sry }} className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-[0_24px_50px_-28px_rgba(18,19,22,0.55)]">
        <Image src={p.image} alt={`${p.name}: ${p.desc}`} fill sizes="(min-width: 768px) 30rem, 82vw" className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-xs font-medium text-paper backdrop-blur">{p.category}</span>
        <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-3 place-items-center rounded-full bg-signal text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight />
        </span>
      </motion.div>
      <div className="mt-5 flex items-baseline gap-3">
        <span className="font-mono text-sm text-signal-deep">{String(i + 1).padStart(2, '0')}</span>
        <h3 className="font-display text-2xl font-bold group-hover:text-signal-deep">{p.name}</h3>
      </div>
      <p className="mt-1.5 line-clamp-2 pl-8 text-muted">{p.desc}</p>
    </Link>
  );
}

export function Work() {
  const items = FEATURED.map((s) => portfolio.find((p) => p.slug === s)).filter((p): p is P => Boolean(p));
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const calc = () => {
      const wide = window.innerWidth >= 900 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setPinned(wide);
      if (wide && track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

  const header = (
    <div className="container-x flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal-deep">Selected work</p>
        <h2 className="font-display max-w-2xl text-4xl font-bold md:text-6xl">Real businesses, real builds.</h2>
      </div>
      <Link href="/projects" className="inline-flex items-center gap-2 font-semibold hover:text-signal-deep">
        All {portfolio.length} projects <ArrowRight size={18} />
      </Link>
    </div>
  );

  if (!pinned) {
    return (
      <section ref={section} className="bg-paper-2 py-24">
        {header}
        <div className="rail mt-12 flex gap-6 overflow-x-auto pb-6">
          {items.map((p, i) => <Card key={p.slug} p={p} i={i} />)}
        </div>
      </section>
    );
  }

  return (
    <section ref={section} className="bg-paper-2" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-12 overflow-hidden pt-16">
        {header}
        <motion.div ref={track} style={{ x }} className="flex gap-8 pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] pr-24 will-change-transform">
          {items.map((p, i) => <Card key={p.slug} p={p} i={i} />)}
        </motion.div>
        <div className="container-x">
          <div className="h-1 w-full overflow-hidden rounded-full bg-line">
            <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-signal" />
          </div>
        </div>
      </div>
    </section>
  );
}
