'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LAYERS = [
  { key: 'base', title: 'Foundation', text: 'Real code, real hosting. Next.js, fast by default.' },
  { key: 'design', title: 'Design', text: 'A layout built around what your customers need first.' },
  { key: 'content', title: 'Content', text: 'Clear copy that says who you serve and where.' },
  { key: 'action', title: 'Interaction', text: 'Quote forms, click-to-call and WhatsApp that actually work.' },
  { key: 'seo', title: 'SEO & speed', text: 'Structured data, clean URLs and Core Web Vitals tuned.' },
];

function Tag({ n, label }: { n: number; label: string }) {
  return <span className="absolute -left-3 -top-3 z-10 rounded-full bg-ink px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-paper ring-1 ring-white/30"><span className="text-signal">0{n}</span> {label}</span>;
}

function Bars({ rows, className = '' }: { rows: number[]; className?: string }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {rows.map((w, i) => (
        <div key={i} className="h-2 rounded-full bg-current opacity-60" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

/**
 * Exploded view: a website split into its layers. Pinned, and the layers rise apart along Z
 * as you scroll (GSAP ScrollTrigger, scrubbed). Illustration of how we build, using a real project as the base.
 */
export function Exploded() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-layer]');
        const notes = gsap.utils.toArray<HTMLElement>('[data-note]');
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=2200', pin: true, anticipatePin: 1, scrub: 1 },
        });
        tl.fromTo(stage.current, { rotationX: 30, rotationZ: -14, scale: 0.95, y: 20 }, { rotationX: 54, rotationZ: -32, scale: 0.95, y: -10 }, 0);
        layers.forEach((l, i) => tl.fromTo(l, { z: 0 }, { z: i * 62 }, 0));
        notes.forEach((n, i) => tl.fromTo(n, { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.15 }, 0.35 + i * 0.12));
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grain rules relative h-svh overflow-hidden bg-ink text-paper">
      <div className="container-x relative z-10 pt-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal">How a site is built</p>
        <h2 className="font-display max-w-2xl text-4xl font-bold md:text-6xl">Every layer, built on purpose.</h2>
      </div>

      <div className="absolute inset-0 flex items-center justify-center pt-16 md:justify-start md:pl-[9vw] md:pt-28 lg:pl-[18vw] xl:pl-[24vw]" style={{ perspective: '1400px' }}>
        <div ref={stage} className="relative h-[17rem] w-[26rem] max-w-[88vw] scale-[0.72] md:scale-100" style={{ transformStyle: 'preserve-3d' }}>
          {/* 0 foundation: a real project screenshot */}
          <div data-layer className="absolute inset-0 overflow-hidden rounded-2xl border border-white/20 bg-card shadow-2xl" style={{ transformStyle: 'preserve-3d' }}><Tag n={1} label="Foundation" />
            <Image src="/images/projects/parker-electrical-solutions.jpg" alt="Screenshot of the Parker Electrical Solutions website, used as the foundation layer of the exploded view" fill sizes="26rem" className="object-cover" />
          </div>
          {/* 1 design */}
          <div data-layer className="absolute inset-0 rounded-2xl border border-teal/60 bg-teal/25 p-4 backdrop-blur-[1px]"><Tag n={2} label="Design" />
            <div className="flex h-full flex-col gap-3 text-paper">
              <div className="h-7 rounded-lg border border-white/30" />
              <div className="flex-1 rounded-xl border border-dashed border-white/40" />
              <div className="grid grid-cols-3 gap-3"><div className="h-14 rounded-lg border border-white/30" /><div className="h-14 rounded-lg border border-white/30" /><div className="h-14 rounded-lg border border-white/30" /></div>
            </div>
          </div>
          {/* 2 content */}
          <div data-layer className="absolute inset-0 rounded-2xl border border-white/30 bg-ink-3/70 p-6 text-paper"><Tag n={3} label="Content" />
            <div className="h-4 w-3/5 rounded-full bg-paper" />
            <Bars rows={[90, 74, 82]} className="mt-5" />
            <div className="mt-6 grid grid-cols-3 gap-4"><Bars rows={[100, 70]} /><Bars rows={[100, 60]} /><Bars rows={[100, 80]} /></div>
          </div>
          {/* 3 interaction */}
          <div data-layer className="absolute inset-0 rounded-2xl border border-signal/60 bg-signal/15 p-6"><Tag n={4} label="Interaction" />
            <div className="absolute bottom-6 left-6 rounded-full bg-signal px-5 py-2.5 text-xs font-semibold text-white shadow-lg">Get a quote</div>
            <div className="absolute bottom-6 right-6 rounded-full border border-white/50 px-4 py-2.5 text-xs font-semibold text-paper">WhatsApp</div>
            <div className="absolute right-6 top-6 h-24 w-36 rounded-xl border border-white/40 bg-ink/50 p-3"><div className="mb-2 h-2 rounded bg-white/50" /><div className="mb-2 h-2 rounded bg-white/30" /><div className="h-6 rounded bg-signal/80" /></div>
          </div>
          {/* 4 seo */}
          <div data-layer className="absolute inset-0 rounded-2xl border border-white/40 bg-white/10 p-5 text-xs font-mono text-paper"><Tag n={5} label="SEO" />
            <div className="flex flex-wrap gap-2">
              {['schema.org', 'sitemap.xml', 'canonical', 'LCP < 2.5s', 'alt text'].map((t) => (
                <span key={t} className="rounded-full border border-white/50 bg-ink/60 px-3 py-1">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ol className="absolute right-[5vw] top-1/2 z-10 hidden w-[18rem] -translate-y-1/2 xl:w-[22rem] space-y-5 md:block">
        {[...LAYERS].reverse().map((l) => (
          <li key={l.key} data-note className="border-l-2 border-signal pl-4">
            <p className="font-mono text-[10px] tracking-widest text-signal">LAYER 0{LAYERS.indexOf(l) + 1}</p>
            <p className="font-display text-xl font-semibold">{l.title}</p>
            <p className="text-sm text-paper/70">{l.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
