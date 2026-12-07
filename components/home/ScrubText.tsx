'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';

const TEXT =
  'Most of our clients are local businesses. We make the website fast, make it show up on Google and make it turn visitors into calls. Then an AI receptionist answers the calls you miss.';

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [10, 0]);
  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span style={{ opacity, y }} className="inline-block">{word}</motion.span>
    </span>
  );
}

/** Words light up one by one as the section scrolls through the viewport. */
export function ScrubText() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });
  const words = TEXT.split(' ');
  return (
    <section className="bg-paper py-28 md:py-44">
      <div ref={ref} className="container-x">
        <p className="mb-8 text-sm font-semibold uppercase tracking-widest text-signal-deep">What we believe</p>
        <p className="font-display max-w-5xl text-3xl font-semibold leading-[1.15] md:text-6xl" aria-label={TEXT}>
          {words.map((w, i) => (
            <Word key={i} word={w} range={[i / words.length, Math.min(1, (i + 1.6) / words.length)]} progress={scrollYProgress} />
          ))}
        </p>
      </div>
    </section>
  );
}
