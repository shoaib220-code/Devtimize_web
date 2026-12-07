'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import portfolio from '@/content/data/portfolio.json';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const COUNT = 16;
const ITEMS = portfolio.slice(0, COUNT);
const STEP = 45; // degrees between cards: 8 per turn, 2 turns
const RADIUS = 640;
const RISE = 70; // vertical gap per card; the same card one turn up is 560px away, so nothing stacks
const LAST = COUNT - 1;

/**
 * Spiral gallery: projects on a vertical helix (CSS 3D). The scroll rotation and the climb are locked
 * together (rot = -STEP * i, y = -RISE * i), so the card for the current position always faces the viewer
 * dead centre, big and sharp, while its neighbours trail off into the dark. Pinned and scrubbed.
 */
export function Spiral() {
  const root = useRef<HTMLElement>(null);
  const helix = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const paint = (pos: number) => {
        let best = 0;
        ITEMS.forEach((_, i) => {
          const d = Math.abs(i - pos);
          if (d < Math.abs(best - pos)) best = i;
          const el = cards.current[i];
          if (el) {
            el.style.opacity = String(Math.max(0.07, 1 - d * 0.34));
            el.style.filter = d < 0.5 ? 'none' : `brightness(${Math.max(0.35, 1 - d * 0.2)})`;
          }
        });
        setActive(best);
      };
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const state = { pos: 0 };
        paint(0);
        gsap.to(state, {
          pos: LAST,
          ease: 'none',
          onUpdate: () => {
            gsap.set(helix.current, { rotationY: -STEP * state.pos, y: ((LAST / 2) - state.pos) * RISE });
            paint(state.pos);
          },
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=3200', pin: true, anticipatePin: 1, scrub: 0.8 },
        });
        gsap.set(helix.current, { rotationY: 0, y: (LAST / 2) * RISE });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grain rules relative h-svh overflow-hidden bg-ink-2 text-paper">
      <div className="container-x relative z-30 bg-gradient-to-b from-ink-2 via-ink-2/85 to-transparent pb-10 pt-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal">Our work</p>
        <h2 className="font-display max-w-xl text-4xl font-bold md:text-6xl">A spiral of things we shipped.</h2>
      </div>

      <div className="absolute inset-0 z-10 flex items-center justify-center" style={{ perspective: '1700px' }}>
        <div ref={helix} className="relative h-0 w-0" style={{ transformStyle: 'preserve-3d' }}>
          {ITEMS.map((p, i) => (
            <Link
              key={p.slug}
              ref={(el) => { cards.current[i] = el; }}
              href={`/projects/${p.slug}`}
              className="group absolute block h-[10.5rem] w-[15rem] overflow-hidden rounded-2xl border border-white/25 bg-ink shadow-2xl transition-[opacity,filter] duration-300 md:h-[13.5rem] md:w-[19.5rem]"
              style={{
                left: '-7.5rem',
                top: '-5.25rem',
                transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px) translateY(${(i - LAST / 2) * RISE}px)`,
                backfaceVisibility: 'hidden',
              }}
              aria-label={p.name}
            >
              <Image src={p.image} alt={`${p.name}: ${p.desc}`} fill sizes="20rem" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </Link>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-ink-2 via-ink-2/90 to-transparent pb-8 pt-20" aria-live="polite">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-signal">{String(active + 1).padStart(2, '0')} / {COUNT} · {ITEMS[active].category}</p>
            <p className="font-display mt-1 text-3xl font-bold md:text-4xl">{ITEMS[active].name}</p>
            <p className="mt-1 line-clamp-2 text-paper/65">{ITEMS[active].desc}</p>
            <p className="mt-2 font-mono text-xs text-paper/45">{ITEMS[active].stack.slice(0, 4).join(' · ')}</p>
          </div>
          <Link href={`/projects/${ITEMS[active].slug}`} className="rounded-full bg-signal px-7 py-3.5 font-semibold text-white hover:bg-signal-deep">View case study</Link>
        </div>
      </div>
    </section>
  );
}
