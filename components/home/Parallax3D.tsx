'use client';

import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion, type MotionValue } from 'motion/react';
import { MessageCircle, Mail, PhoneCall, CalendarCheck, Code2, Sparkles } from 'lucide-react';
import { Magnetic } from '@/components/Magnetic';
import { SITE, waLink } from '@/lib/site';

/** One depth layer: moves with the pointer (horizontal + vertical) in proportion to its depth. */
function Layer({ depth, mx, my, className, children }: { depth: number; mx: MotionValue<number>; my: MotionValue<number>; className: string; children: ReactNode }) {
  const x = useTransform(mx, (v) => v * depth * 90);
  const y = useTransform(my, (v) => v * depth * 90);
  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`} aria-hidden="true">
      {children}
    </motion.div>
  );
}

/** CTA with mouse-driven 3D parallax: layers at different depths slide against each other. */
export function Parallax3D() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 80, damping: 18 });
  const my = useSpring(rawY, { stiffness: 80, damping: 18 });
  const rotY = useTransform(mx, (v) => v * 10);
  const rotX = useTransform(my, (v) => v * -8);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-signal text-white"
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        rawX.set((e.clientX - r.left) / r.width - 0.5);
        rawY.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { rawX.set(0); rawY.set(0); }}
      style={{ perspective: 1200 }}
    >
      <Layer depth={0.2} mx={mx} my={my} className="-left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-ink/20 blur-3xl"><span /></Layer>
      <Layer depth={0.35} mx={mx} my={my} className="-bottom-32 right-0 h-[26rem] w-[26rem] rounded-full bg-white/25 blur-3xl"><span /></Layer>

      <Layer depth={0.8} mx={mx} my={my} className="left-[8%] top-[18%] hidden md:block">
        <div className="float-y flex items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-paper shadow-2xl"><PhoneCall size={16} className="text-signal" /> Call answered</div>
      </Layer>
      <Layer depth={1.2} mx={mx} my={my} className="right-[9%] top-[22%] hidden md:block">
        <div className="float-y flex items-center gap-2 rounded-2xl bg-paper px-4 py-3 text-sm font-medium text-ink shadow-2xl" style={{ animationDelay: '1s' }}><CalendarCheck size={16} className="text-signal-deep" /> Booked</div>
      </Layer>
      <Layer depth={1.0} mx={mx} my={my} className="bottom-[16%] left-[14%] hidden md:block">
        <div className="float-y grid h-16 w-16 place-items-center rounded-2xl bg-teal text-paper shadow-2xl" style={{ animationDelay: '2s' }}><Code2 /></div>
      </Layer>
      <Layer depth={1.5} mx={mx} my={my} className="bottom-[20%] right-[14%] hidden md:block">
        <div className="float-y grid h-14 w-14 place-items-center rounded-full bg-ink text-signal shadow-2xl" style={{ animationDelay: '3s' }}><Sparkles /></div>
      </Layer>
      <Layer depth={0.6} mx={mx} my={my} className="left-1/2 top-[12%] -ml-40 hidden h-80 w-80 rounded-full border border-white/30 md:block"><span /></Layer>
      <Layer depth={0.9} mx={mx} my={my} className="left-1/2 top-[8%] -ml-56 hidden h-[28rem] w-[28rem] rounded-full border border-white/15 md:block"><span /></Layer>

      <motion.div style={{ rotateX: rotX, rotateY: rotY, y: drift, transformStyle: 'preserve-3d' }} className="relative z-10 mx-auto flex min-h-[80svh] max-w-5xl flex-col items-center justify-center px-5 py-28 text-center">
        <p className="font-mono text-sm uppercase tracking-widest text-white/85">Let’s work together</p>
        <h2 className="font-display mt-4 text-6xl font-bold leading-[0.95] md:text-9xl" style={{ transform: 'translateZ(60px)' }}>Have a project in mind?</h2>
        <p className="mt-6 max-w-xl text-lg text-white/90" style={{ transform: 'translateZ(30px)' }}>Tell us what you need. You get a reply within 24 hours and a clear quote, no pressure.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4" style={{ transform: 'translateZ(50px)' }}>
          <Magnetic><Link href="/contact" className="inline-block rounded-full bg-ink px-9 py-5 text-lg font-semibold text-paper">Get a quote</Link></Magnetic>
          <Magnetic>
            <a href={waLink()} className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-9 py-5 text-lg font-semibold transition-colors hover:bg-white hover:text-signal-deep"><MessageCircle size={20} /> WhatsApp</a>
          </Magnetic>
          <Magnetic>
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-9 py-5 text-lg font-semibold transition-colors hover:bg-white hover:text-signal-deep"><Mail size={20} /> Email</a>
          </Magnetic>
        </div>
      </motion.div>
    </section>
  );
}
