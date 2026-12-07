'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { Phone, CalendarCheck } from 'lucide-react';
import pricing from '@/content/data/pricing.json';
import { Reveal } from '@/components/Reveal';

/** Illustrative transcript. Labelled "Example call" in the UI; not a real customer. */
const LINES: { who: 'caller' | 'ai'; text: string }[] = [
  { who: 'caller', text: 'Hi, I need someone to look at a fault, it’s fairly urgent.' },
  { who: 'ai', text: 'Of course. Can I take your name and the postcode of the property?' },
  { who: 'caller', text: 'Sam, and it’s in the CM20 area.' },
  { who: 'ai', text: 'Thanks Sam. I can book you in tomorrow at 9:00. Shall I confirm that?' },
];

export function Receptionist() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? LINES.length : 0);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 16 });
  const sry = useSpring(ry, { stiffness: 120, damping: 16 });

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setN((v) => (v >= LINES.length + 2 ? 0 : v + 1)), 1700);
    return () => clearInterval(id);
  }, [reduce]);

  const p = pricing.aiReceptionist;
  const booked = n > LINES.length;

  return (
    <section className="relative overflow-hidden bg-ink py-24 text-paper md:py-36">
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal">AI Receptionist</p>
          <h2 className="font-display text-4xl font-bold md:text-6xl">Every missed call is a lost client. <span className="shimmer-text">Stop losing them.</span></h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">
            An AI receptionist that answers your phone 24/7, qualifies the caller and books the appointment. Built for clinics, law firms, trades and other local businesses.
          </p>
          <ul className="mt-8 grid max-w-xl gap-3 text-paper/85 sm:grid-cols-2">
            {['Answers instantly, day or night', 'Captures name, number and need', 'Books into your calendar', 'Natural, human-sounding speech'].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-signal/20 text-signal">✓</span>{t}</li>
            ))}
          </ul>
          <p className="mt-8 text-paper/65">
            Typically ${p.setupLow.toLocaleString()}–{p.setupHigh.toLocaleString()} setup and ${p.monthlyLow}–{p.monthlyHigh.toLocaleString()}/month, depending on scope. <span className="text-paper">Book a call for your exact quote.</span>
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/demo" className="rounded-full bg-signal px-7 py-4 font-semibold text-white shadow-[0_10px_40px_-8px_rgba(255,90,31,0.7)] transition-colors hover:bg-signal-deep">Hear a demo call</Link>
            <Link href="/ai-receptionist" className="rounded-full border border-white/20 px-7 py-4 font-semibold transition-colors hover:border-paper">How it works</Link>
          </div>
        </Reveal>

        <div
          className="flex justify-center"
          style={{ perspective: 1100 }}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse') return;
            const r = e.currentTarget.getBoundingClientRect();
            ry.set(((e.clientX - r.left) / r.width - 0.5) * 22);
            rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16);
          }}
          onPointerLeave={() => { rx.set(0); ry.set(0); }}
        >
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
            className="relative w-[19.5rem] rounded-[2.8rem] border-[10px] border-ink-3 bg-ink-2 p-4 shadow-[0_50px_90px_-30px_rgba(255,90,31,0.35)] sm:w-[21rem]"
          >
            <div className="mx-auto mb-4 h-5 w-24 rounded-full bg-ink-3" />
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-signal text-white"><Phone size={18} /></span>
              <div>
                <p className="font-display font-semibold leading-tight">Incoming call</p>
                <p className="text-xs text-paper/55">Example call · AI receptionist</p>
              </div>
            </div>

            <div className="my-4 flex h-12 items-center justify-center gap-[3px]" aria-hidden="true">
              {Array.from({ length: 28 }).map((_, i) => (
                <span key={i} className="wave-bar block w-[3px] rounded-full bg-signal" style={{ height: '100%', animationDelay: `${(i % 9) * 0.11}s`, animationDuration: `${0.8 + (i % 5) * 0.15}s` }} />
              ))}
            </div>

            <div className="min-h-[17rem] space-y-2.5 text-[13px] leading-snug">
              <AnimatePresence initial={false}>
                {LINES.slice(0, n).map((l, i) => (
                  <motion.div
                    key={i}
                    layout
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${l.who === 'ai' ? 'ml-auto rounded-br-sm bg-signal text-white' : 'rounded-bl-sm bg-ink-3 text-paper/90'}`}
                  >
                    {l.text}
                  </motion.div>
                ))}
              </AnimatePresence>
              {booked && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2.5 rounded-2xl border border-signal/50 bg-signal/10 px-3.5 py-3 text-paper">
                  <CalendarCheck className="text-signal" size={20} />
                  <span className="font-semibold">Booked: tomorrow, 9:00</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
