'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { PencilSketch } from './PencilSketch';
import { UglySite } from './UglySite';

/**
 * Draft → final slider. Left is the same page rendered as a rough wireframe, right is the finished site.
 * It is an illustration of our process, not a client's real "before".
 */
export function BeforeAfter() {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(2);
  const dragging = useRef(false);
  const touched = useRef(false);
  const [mode, setMode] = useState<'sketch' | 'old'>('sketch');

  const move = useCallback((clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(98, Math.max(2, ((clientX - r.left) / r.width) * 100)));
  }, []);

  // Scroll-driven reveal: as the frame travels up the screen the finished site wipes in on its own.
  // Touching or dragging the handle takes over; reduced motion starts at the halfway point.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPos(50); return; }
    const onScroll = () => {
      if (touched.current || !box.current) return;
      const r = box.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const k = (vh * 0.9 - r.top) / (vh * 0.9 - (vh - r.height) * 0.35); // 0 as it enters, 1 once it is well up the screen
      setPos(Math.min(98, Math.max(2, k * 96 + 2)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="bg-paper py-24 md:py-36">
      <div className="container-x">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal-deep">Draft to launch</p>
        <h2 className="font-display max-w-3xl text-4xl font-bold md:text-6xl">From a pencil sketch to a site that sells.</h2>
        <p className="mt-4 max-w-xl text-muted">A client brings us a sketch or an old site like this one. Scroll and watch it turn into a real, fast, finished website. Or drag the handle.</p>

        <div className="mt-8 inline-flex gap-1 rounded-full border border-line bg-card p-1 text-sm font-semibold" role="tablist" aria-label="Choose the starting point">
          {([['sketch', 'Pencil sketch'], ['old', 'Old website']] as const).map(([k, label]) => (
            <button key={k} role="tab" aria-selected={mode === k} onClick={() => setMode(k)} className={`rounded-full px-5 py-2 transition-colors ${mode === k ? 'bg-ink text-paper' : 'text-muted hover:text-ink'}`}>{label}</button>
          ))}
        </div>

        <motion.div
          ref={box}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8 }}
          className="relative mt-6 aspect-[16/10] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-[2rem] border border-line bg-card shadow-[0_40px_80px_-40px_rgba(18,19,22,0.5)]"
          onPointerDown={(e) => { dragging.current = true; touched.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
          onPointerMove={(e) => dragging.current && move(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
          role="slider"
          aria-label="Compare the starting point with the finished website"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          tabIndex={0}
          onKeyDown={(e) => {
            touched.current = true;
            if (e.key === 'ArrowLeft') setPos((p) => Math.max(2, p - 4));
            if (e.key === 'ArrowRight') setPos((p) => Math.min(98, p + 4));
          }}
        >
          {/* final */}
          <Image src="/images/projects/parker-electrical-solutions.jpg" alt="Finished website for Parker Electrical Solutions" fill sizes="(min-width:1280px) 72rem, 100vw" className="pointer-events-none object-cover" />
          {/* draft: the client's pencil sketch */}
          <div className="pointer-events-none absolute inset-0 bg-paper-2" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            {mode === 'sketch' ? <PencilSketch /> : <UglySite />}
          </div>

          <span className="pointer-events-none absolute left-5 top-5 rounded-full bg-ink px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-paper">{mode === 'sketch' ? 'Client’s idea' : 'Their old website'}</span>
          <span className="pointer-events-none absolute right-5 top-5 rounded-full bg-signal px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white">What we built</span>

          <div className="pointer-events-none absolute inset-y-0 w-[3px] bg-signal" style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}>
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-paper bg-signal text-xl text-white shadow-xl">⇄</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
