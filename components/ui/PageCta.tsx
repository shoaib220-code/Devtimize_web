import Link from 'next/link';
import { MessageCircle, Mail, Clock } from 'lucide-react';
import { SITE, waLink } from '@/lib/site';

const STEPS = [
  { n: '01', t: 'You send a short brief', d: 'A few lines on what you need. No forms to dread.' },
  { n: '02', t: 'Reply within 24 hours', d: 'A real person answers, straight from the founder.' },
  { n: '03', t: 'A clear fixed quote', d: 'Scope, timeline and price in writing. No pressure.' },
];

export function PageCta({ title = 'Have a project in mind?', text = 'Tell us what you need. You get a reply within 24 hours and a clear quote.' }: { title?: string; text?: string }) {
  return (
    <section className="px-4 pb-20 md:px-10 md:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-signal p-8 text-white md:p-16">
        {/* decorative rings */}
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full border border-white/15" />
        <div aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-[20rem] w-[20rem] rounded-full border border-white/20" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-[22rem] w-[22rem] rounded-full bg-white/[0.06]" />

        <div className="relative grid items-center gap-10 md:grid-cols-[1.2fr_1fr] md:gap-14">
          <div>
            <p className="font-mono text-sm uppercase tracking-widest text-white/80">Let’s work together</p>
            <h2 className="font-display mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{title}</h2>
            <p className="mt-4 max-w-xl text-lg text-white/90">{text}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-full bg-ink px-8 py-4 font-semibold text-paper transition-transform hover:-translate-y-0.5">Get a quote</Link>
              <a href={waLink()} className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-8 py-4 font-semibold transition-colors hover:bg-white hover:text-signal-deep"><MessageCircle size={18} /> WhatsApp</a>
            </div>
            <a href={`mailto:${SITE.email}`} className="mt-6 inline-flex items-center gap-2 text-sm text-white/85 underline-offset-4 hover:underline"><Mail size={15} /> {SITE.email}</a>
          </div>

          <div className="rounded-3xl bg-ink/90 p-6 text-paper shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] md:p-8">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-paper/60"><Clock size={14} /> What happens next</p>
            <ol className="mt-5 space-y-5">
              {STEPS.map((s) => (
                <li key={s.n} className="flex gap-4">
                  <span className="font-display text-2xl font-bold leading-none text-signal">{s.n}</span>
                  <div>
                    <p className="font-semibold leading-snug">{s.t}</p>
                    <p className="mt-1 text-sm text-paper/65">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
