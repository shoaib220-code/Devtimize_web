'use client';

import Link from 'next/link';
import { useEffect, useState, type PointerEvent } from 'react';
import { ArrowUp, ArrowUpRight, MessageCircle } from 'lucide-react';
import global from '@/content/global.json';
import { SITE, waLink } from '@/lib/site';
import { Magnetic } from '@/components/Magnetic';

const ZONES = [
  { city: 'United Kingdom', tz: 'Europe/London' },
  { city: 'Kuwait', tz: 'Asia/Kuwait' },
  { city: 'USA (New York)', tz: 'America/New_York' },
];

function hourIn(tz: string, d: Date) {
  return Number(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: 'numeric', hour12: false }).format(d)) % 24;
}

/** Live local times for the markets we serve; renders nothing until mounted to avoid hydration drift. */
function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {ZONES.map((z) => {
        const h = now ? hourIn(z.tz, now) : -1;
        const open = h >= 9 && h < 20;
        return (
          <li key={z.tz} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur">
            <p className="text-xs text-paper/50">{z.city}</p>
            <p className="font-display mt-1 text-3xl font-bold tabular-nums">
              {now ? new Intl.DateTimeFormat('en-GB', { timeZone: z.tz, hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(now) : '--:--:--'}
            </p>
            <p className="mt-2 flex items-center gap-2 text-xs text-paper/60">
              <span className={`h-2 w-2 rounded-full ${open ? 'bg-emerald-400' : 'bg-paper/30'}`} />
              {now ? (open ? 'Likely online' : 'Replies next morning') : ' '}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

export function Footer() {
  const groups = global.footer.groups as { heading: string; links: { text: string; href: string }[] }[];
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const spot = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <footer className="grain relative overflow-hidden bg-ink text-paper">
      <div className="rules pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* 1. Closing call to action */}
      <div className="container-x relative pb-16 pt-20 md:pb-24 md:pt-32">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs text-paper/80">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Taking new projects
        </p>
        <h2 className="font-display max-w-5xl text-5xl font-bold leading-[0.95] md:text-8xl">
          Let’s build something that <span className="shimmer-text">feels alive.</span>
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-signal px-8 py-4 text-lg font-semibold text-white shadow-[0_10px_40px_-8px_rgba(255,90,31,0.8)] transition-colors hover:bg-signal-deep">
              Start a project <ArrowUpRight size={20} />
            </Link>
          </Magnetic>
          <Magnetic>
            <a href={waLink()} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-lg font-semibold transition-colors hover:border-paper">
              <MessageCircle size={20} /> WhatsApp
            </a>
          </Magnetic>
          <a href={`mailto:${SITE.email}`} className="ml-2 text-paper/70 underline-offset-4 hover:text-signal hover:underline">{SITE.email}</a>
        </div>
      </div>

      {/* 2. Live local times */}
      <div className="container-x relative"><Clocks /></div>

      {/* 3. Link directory */}
      <div className="container-x relative py-16 md:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {groups.map((g) => (
            <div key={g.heading}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-signal">{g.heading}</h4>
              <ul className="space-y-2.5 text-sm">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="group inline-flex items-center gap-1 text-paper/80 transition-colors hover:text-paper">
                      <span className="transition-transform duration-300 group-hover:translate-x-1">{l.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Wordmark with a pointer-following light */}
      <div
        onPointerMove={spot}
        className="relative select-none overflow-hidden border-t border-white/10 px-2 pt-8"
        style={{ ['--mx' as string]: '50%', ['--my' as string]: '40%' }}
        aria-hidden="true"
      >
        <p
          className="font-display whitespace-nowrap text-center text-[18.5vw] font-bold leading-[0.9] tracking-tight"
          style={{
            backgroundImage: 'linear-gradient(180deg, rgba(244,240,230,0.55) 0%, rgba(244,240,230,0.05) 85%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          devtimize
        </p>
      </div>

      {/* 5. Bottom bar */}
      <div className="container-x relative flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-paper/50 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Devtimize · Websites, Google and AI receptionists for home service businesses</p>
        <div className="flex flex-wrap items-center gap-5">
          <a href={SITE.social.instagram} className="hover:text-paper">Instagram</a>
          <a href={SITE.social.facebook} className="hover:text-paper">Facebook</a>
          <a href={SITE.social.linkedin_founder} className="hover:text-paper">LinkedIn</a>
          <button onClick={toTop} className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-paper/80 transition-colors hover:border-signal hover:text-paper">
            Back to top <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
