'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight, MessageCircle, ChevronDown } from 'lucide-react';
import { SplitWords } from '@/components/Reveal';
import { Magnetic } from '@/components/Magnetic';
import { waLink } from '@/lib/site';

const HeroCanvas = dynamic(() => import('@/components/webgl/HeroCanvas'), { ssr: false });

const WORDS = ['WEBSITES', 'GOOGLE MAPS', 'AI RECEPTIONISTS', 'LOCAL SEO', 'HANDYMEN', 'ELECTRICIANS'];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <HeroCanvas />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-ink/75 via-ink/30 to-transparent lg:w-3/5" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" aria-hidden="true" />

      <div className="container-x relative flex min-h-[100svh] flex-col justify-center pb-28 pt-28">
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-1.5 text-xs font-medium text-paper/90 backdrop-blur">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-signal" /></span>
          For US home-service businesses · Taking new projects
        </p>

        <h1 className="font-display max-w-[16ch] text-[3.1rem] font-bold leading-[0.95] sm:text-7xl lg:max-w-[14ch] lg:text-[5.75rem]">
          <SplitWords text="Get found on Google." delay={0.2} />
          <br />
          <span className="shimmer-text"><SplitWords text="Never miss a call." delay={0.45} /></span>
        </h1>

        <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/80">
          Devtimize builds websites, Google Business Profile and local SEO, and AI receptionists for US home-service businesses such as handymen and electricians, so they get found on Google and stop missing calls. We also build custom web apps, automation and AI tools.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Magnetic>
            <Link href="/home-service-marketing" className="inline-flex items-center gap-2 rounded-full bg-signal px-7 py-4 font-semibold text-white shadow-[0_10px_40px_-8px_rgba(255,90,31,0.8)] transition-colors hover:bg-signal-deep">
              See how it works <ArrowRight size={18} />
            </Link>
          </Magnetic>
          <Magnetic>
            <a href={waLink()} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-7 py-4 font-semibold text-paper backdrop-blur transition-colors hover:border-paper">
              <MessageCircle size={18} /> Talk on WhatsApp
            </a>
          </Magnetic>
        </div>

        <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6">
          {[['$1,500', 'Growth Package from'], ['48h', 'AI receptionist setup'], ['24h', 'Reply time']].map(([n, l]) => (
            <div key={l}><dt className="font-display text-2xl font-bold text-paper md:text-3xl">{n}</dt><dd className="text-xs text-paper/60 md:text-sm">{l}</dd></div>
          ))}
        </dl>

        <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-paper/60 lg:flex" aria-hidden="true">
          scroll <ChevronDown size={16} className="animate-bounce" />
        </div>
      </div>

      <div className="marquee relative border-y border-white/10 bg-ink/70 py-5 backdrop-blur" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-3xl font-bold text-paper/90 md:text-4xl">
          {[...WORDS, ...WORDS].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className={i % 2 ? 'text-outline' : ''}>{t}</span>
              <span className="text-signal">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
