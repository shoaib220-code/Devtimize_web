'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PANELS = [
  { id: 'electricians', label: 'Electricians', img: '/images/projects/parker-electrical-solutions.jpg', href: '/projects/parker-electrical-solutions', text: 'Local-SEO websites with quote forms for trades.' },
  { id: 'hvac', label: 'HVAC & cooling', img: '/images/projects/defence-cooling-centre.jpg', href: '/industries/hvac-websites', text: 'Lead-capture sites for repair and installation businesses.' },
  { id: 'clinics', label: 'Clinics', img: '/images/projects/aneel-dental-clinic.jpg', href: '/industries/dentist-websites', text: 'Patient and appointment software for dental practices.' },
  { id: 'restaurants', label: 'Restaurants', img: '/images/projects/farm-house-restaurant.jpg', href: '/industries/restaurant-websites', text: 'Menus, bookings and reservations that fill tables.' },
  { id: 'salons', label: 'Salons & barbers', img: '/images/projects/hector-the-barber.jpg', href: '/industries/medspa-websites', text: 'Booking-first websites for beauty and grooming.' },
  { id: 'ai', label: 'AI & automation', img: '/images/projects/rag-chatbot.jpg', href: '/services/ai-automation', text: 'Chatbots, RAG assistants and trading bots.' },
];

/**
 * Image accordion driven by scroll: the section pins (desktop and phones) and scrolling opens the panels one after
 * another (progress rail underneath). Hover or tap still works too.
 */
export function Accordion() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: `+=${PANELS.length * 520}`,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            setProgress(self.progress);
            setActive(Math.min(PANELS.length - 1, Math.floor(self.progress * PANELS.length)));
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="flex h-svh items-center bg-paper-2 py-0">
      <div className="container-x w-full">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-signal-deep md:mb-3">Who we build for</p>
        <h2 className="font-display max-w-3xl text-[1.7rem] font-bold leading-tight md:text-6xl">Local businesses that live on the phone and the search results.</h2>

        <div className="mt-5 flex h-[min(24rem,48svh)] flex-col gap-2 md:mt-10 md:h-[min(30rem,50svh)] md:flex-row md:gap-3">
          {PANELS.map((p, i) => {
            const on = i === active;
            return (
              <Link
                key={p.id}
                href={p.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={(e) => { if (!on && window.matchMedia('(hover: none)').matches) { e.preventDefault(); setActive(i); } }}
                className="group relative min-h-0 min-w-0 overflow-hidden rounded-3xl border border-line bg-ink transition-[flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ flex: on ? 5 : 1 }}
                aria-label={p.label}
              >
                <Image src={p.img} alt={`${p.label} website example`} fill sizes="(min-width: 768px) 40vw, 100vw" className={`object-cover transition-all duration-700 ${on ? 'scale-100 opacity-100' : 'scale-110 opacity-60 grayscale'}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <span className={`absolute left-5 top-5 hidden font-display text-xl font-bold text-paper transition-opacity md:block ${on ? 'opacity-0' : 'opacity-100'}`} style={{ writingMode: 'vertical-rl' }}>{p.label}</span>
                <div className={`absolute inset-x-0 bottom-0 p-4 text-paper transition-all md:p-6 duration-700 ${on ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 '}`}>
                  <p className="font-display text-2xl font-bold md:text-3xl">{p.label}</p>
                  <p className="mt-2 max-w-sm text-paper/80">{p.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-signal">See more <ArrowUpRight size={18} /></span>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-4 flex items-center gap-4 md:mt-6" aria-hidden="true">
          <span className="font-mono text-xs text-muted">{String(active + 1).padStart(2, '0')} / {String(PANELS.length).padStart(2, '0')}</span>
          <div className="relative h-px flex-1 bg-line"><div className="absolute inset-y-0 left-0 bg-signal" style={{ width: `${Math.max(4, progress * 100)}%`, height: 2, top: -0.5 }} /></div>
          <span className="text-xs text-muted">scroll</span>
        </div>
      </div>
    </section>
  );
}
