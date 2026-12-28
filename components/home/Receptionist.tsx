'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { Mic, Phone, PhoneOff, CalendarCheck, Play, RotateCcw, UserCheck, MessageSquareText } from 'lucide-react';
import pricing from '@/content/data/pricing.json';
import { Reveal } from '@/components/Reveal';

/** Illustrative transcript. Labelled "Example call" in the UI; not a real customer. */
const LINES: { who: 'caller' | 'ai'; text: string }[] = [
  { who: 'caller', text: 'Hi, I need someone to look at a fault, it’s fairly urgent.' },
  { who: 'ai', text: 'Of course. Can I take your name and the postcode of the property?' },
  { who: 'caller', text: 'Sam, and it’s in the CM20 area.' },
  { who: 'ai', text: 'Thanks Sam. I can book you in tomorrow at 9:00. Shall I confirm that?' },
];

// Steps after the transcript: 5 = lead saved, 6 = booked, 7 = confirmation text sent.
const LEAD_STEP = LINES.length + 1;
const BOOK_STEP = LINES.length + 2;
const SMS_STEP = LINES.length + 3;
type Phase = 'idle' | 'ringing' | 'playing' | 'done';

export function Receptionist() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('idle');
  const [n, setN] = useState(0);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 16 });
  const sry = useSpring(ry, { stiffness: 120, damping: 16 });

  const play = () => {
    if (phase === 'ringing' || phase === 'playing') return;
    setN(0);
    if (reduce) { setN(SMS_STEP); setPhase('done'); return; }
    setPhase('ringing');
  };

  // ringing -> answered after a beat; then reveal one step at a time
  useEffect(() => {
    if (phase !== 'ringing') return;
    const t = setTimeout(() => setPhase('playing'), 1100);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = setInterval(() => {
      setN((v) => {
        if (v >= SMS_STEP) { clearInterval(id); setTimeout(() => setPhase('done'), 1400); return v; }
        return v + 1;
      });
    }, 1500);
    return () => clearInterval(id);
  }, [phase]);

  const p = pricing.aiReceptionist;
  const live = phase === 'playing';
  const status = phase === 'idle' ? 'Incoming call · tap to answer' : phase === 'ringing' ? 'Ringing…' : phase === 'playing' ? 'AI receptionist is on the call' : 'Call ended · lead saved';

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
          <p className="mt-4 max-w-xl text-paper/65">
            New to this? Start with <Link href="/blog/what-is-an-ai-receptionist" className="text-paper underline underline-offset-4 hover:text-signal">what an AI receptionist is</Link>, or compare{' '}
            <Link href="/blog/ai-receptionist-vs-answering-service-vs-hiring" className="text-paper underline underline-offset-4 hover:text-signal">an AI receptionist with an answering service or a new hire</Link>. Handymen can see how the{' '}
            <Link href="/handyman/ai-receptionist" className="text-paper underline underline-offset-4 hover:text-signal">AI receptionist for a handyman business</Link> takes job calls.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('devbot:call'))} className="inline-flex items-center gap-2 rounded-full bg-signal px-7 py-4 font-semibold text-white shadow-[0_10px_40px_-8px_rgba(255,90,31,0.7)] transition-colors hover:bg-signal-deep"><Mic size={18} /> Talk to our receptionist</button>
            <Link href="/demo" className="rounded-full border border-white/20 px-7 py-4 font-semibold transition-colors hover:border-paper">Hear a demo call</Link>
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
            onClick={() => phase === 'idle' && play()}
            className="relative w-[19.5rem] rounded-[2.8rem] border-[10px] border-ink-3 bg-ink-2 p-4 shadow-[0_50px_90px_-30px_rgba(255,90,31,0.35)] sm:w-[21rem]"
          >
            <div className="mx-auto mb-4 h-5 w-24 rounded-full bg-ink-3" />
            <div className="flex items-center gap-3">
              <span className={`grid h-11 w-11 place-items-center rounded-full text-white ${phase === 'done' ? 'bg-emerald-500' : 'bg-signal'} ${phase === 'idle' || phase === 'ringing' ? 'animate-pulse' : ''}`}>{phase === 'done' ? <PhoneOff size={18} /> : <Phone size={18} />}</span>
              <div>
                <p className="font-display font-semibold leading-tight">{phase === 'idle' || phase === 'ringing' ? 'Incoming call' : 'Example call'}</p>
                <p className="text-xs text-paper/55">{status}</p>
              </div>
            </div>

            <div className="my-4 flex h-12 items-center justify-center gap-[3px]" aria-hidden="true">
              {Array.from({ length: 28 }).map((_, i) => (
                <span key={i} className={`block w-[3px] rounded-full bg-signal ${live ? 'wave-bar' : ''}`} style={{ height: live ? '100%' : '12%', animationDelay: `${(i % 9) * 0.11}s`, animationDuration: `${0.8 + (i % 5) * 0.15}s` }} />
              ))}
            </div>

            <div className="relative">
              <div className="flex h-[24rem] flex-col justify-end gap-2.5 overflow-hidden text-[13px] leading-snug">
                <AnimatePresence initial={false}>
                  {LINES.slice(0, Math.min(n, LINES.length)).map((l, i) => (
                    <motion.div
                      key={i}
                      layout
                      initial={{ opacity: 0, y: 14, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className={`max-w-[85%] shrink-0 rounded-2xl px-3.5 py-2.5 ${l.who === 'ai' ? 'ml-auto rounded-br-sm bg-signal text-white' : 'rounded-bl-sm bg-ink-3 text-paper/90'}`}
                    >
                      {l.text}
                    </motion.div>
                  ))}
                  {n >= LEAD_STEP && (
                    <motion.div key="lead" layout initial={{ opacity: 0, y: 16, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="shrink-0 rounded-2xl border border-emerald-400/40 bg-emerald-400/10 px-3.5 py-3 text-paper">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300"><UserCheck size={15} /> Lead saved to your inbox</p>
                      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[12px]">
                        <dt className="text-paper/50">Name</dt><dd>Sam</dd>
                        <dt className="text-paper/50">Need</dt><dd>Urgent electrical fault</dd>
                        <dt className="text-paper/50">Area</dt><dd>CM20</dd>
                        <dt className="text-paper/50">Number</dt><dd>captured from caller ID</dd>
                      </dl>
                    </motion.div>
                  )}
                  {n >= BOOK_STEP && (
                    <motion.div key="book" layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-signal/50 bg-signal/10 px-3.5 py-2.5 text-paper">
                      <CalendarCheck className="text-signal" size={20} />
                      <span className="font-semibold">Booked: tomorrow, 9:00</span>
                    </motion.div>
                  )}
                  {n >= SMS_STEP && (
                    <motion.div key="sms" layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex shrink-0 items-start gap-2.5 rounded-2xl bg-ink-3 px-3.5 py-2.5 text-paper/90">
                      <MessageSquareText className="mt-0.5 shrink-0 text-signal" size={18} />
                      <span className="text-[12px]">Confirmation text sent to Sam. Nothing lost, nobody went to voicemail.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {phase === 'idle' && (
                <motion.button
                  type="button"
                  onClick={play}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  aria-label="Play the example call"
                  className="group absolute inset-0 grid place-items-center rounded-2xl bg-ink-2/80 backdrop-blur-[2px]"
                >
                  <span className="flex flex-col items-center gap-3">
                    <span className="relative grid h-20 w-20 place-items-center rounded-full bg-signal text-white shadow-[0_10px_40px_-6px_rgba(255,90,31,0.8)] transition-transform group-hover:scale-105">
                      <span className="absolute inset-0 animate-ping rounded-full bg-signal/40" aria-hidden="true" />
                      <Play size={30} className="relative ml-1 fill-current" />
                    </span>
                    <span className="max-w-[13rem] text-center text-sm font-semibold text-paper">Tap to hear how it handles a call and saves the lead</span>
                  </span>
                </motion.button>
              )}
            </div>
            {phase === 'done' && (
              <button type="button" onClick={play} aria-label="Replay the example call" className="mx-auto mt-3 flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-xs font-semibold text-ink transition-transform hover:scale-105">
                <RotateCcw size={14} /> Replay
              </button>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
