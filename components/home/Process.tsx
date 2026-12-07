'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import services from '@/content/data/services.json';

function Step({ i, n, s, progress }: { i: number; n: number; s: { step: string; desc: string }; progress: MotionValue<number> }) {
  const start = i / n;
  const on = useTransform(progress, [start, start + 0.12], [0, 1]);
  const x = useTransform(on, [0, 1], [i % 2 ? 40 : -40, 0]);
  const dot = useTransform(on, [0, 1], ['#d9d2c0', '#ff5a1f']);
  const scale = useTransform(on, [0, 1], [0.6, 1]);
  return (
    <li className="relative grid gap-4 pl-14 md:grid-cols-2 md:gap-20 md:pl-0">
      <motion.span style={{ backgroundColor: dot, scale }} className="absolute left-0 top-2 h-6 w-6 rounded-full border-4 border-paper md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
      <motion.div style={{ opacity: on, x }} className={`rounded-3xl border border-line bg-card p-7 md:p-9 ${i % 2 ? 'md:col-start-2' : 'md:col-start-1 md:text-right'}`}>
        <span className="font-display text-6xl font-bold text-signal">{i + 1}</span>
        <h3 className="font-display mt-2 text-2xl font-bold md:text-3xl">{s.step}</h3>
        <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
      </motion.div>
    </li>
  );
}

export function Process() {
  const steps = services[0].process;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] });
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal-deep">How we work</p>
        <h2 className="font-display max-w-3xl text-4xl font-bold md:text-6xl">Four steps. One person you can actually talk to.</h2>

        <div ref={ref} className="relative mt-16">
          <div className="absolute bottom-0 left-[11px] top-2 w-[2px] bg-line md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
          <motion.div style={{ scaleY: scrollYProgress }} className="absolute bottom-0 left-[11px] top-2 w-[2px] origin-top bg-signal md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
          <ol className="relative space-y-10 md:space-y-16">
            {steps.map((s, i) => (
              <Step key={s.step} i={i} n={steps.length} s={s} progress={scrollYProgress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
