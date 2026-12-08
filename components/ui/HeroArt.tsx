import { Clock, PhoneCall, ShieldCheck, Zap } from 'lucide-react';

const CHIPS = {
  default: [
    { icon: Clock, t: 'Reply in 24h', d: 'From the founder' },
    { icon: ShieldCheck, t: 'Fixed price', d: 'Quoted in writing' },
    { icon: Zap, t: 'Fast by default', d: 'Lighthouse 95+' },
  ],
  receptionist: [
    { icon: PhoneCall, t: 'Call answered', d: 'In under 2 rings' },
    { icon: Clock, t: 'Open 24/7', d: 'Nights and weekends' },
    { icon: ShieldCheck, t: 'Lead saved', d: 'Sent to you instantly' },
  ],
} as const;

/** Decorative right-hand art for text-only page heroes. Large screens only, never intercepts clicks. */
export function HeroArt({ variant = 'default', className = '' }: { variant?: keyof typeof CHIPS; className?: string }) {
  const chips = CHIPS[variant];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute right-0 top-16 hidden h-[22rem] w-64 xl:block ${className}`}>
      <div className="absolute -right-10 -top-6 h-72 w-72 rounded-full border border-signal/25" />
      <div className="absolute right-6 top-6 h-48 w-48 rounded-full border border-signal/40" />
      <div className="absolute right-[4.4rem] top-[4.4rem] h-3 w-3 rounded-full bg-signal shadow-[0_0_0_8px_rgba(255,90,31,0.18)]" />
      {chips.map((c, i) => (
        <div
          key={c.t}
          className="absolute flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-paper shadow-[0_18px_50px_-18px_rgba(0,0,0,0.55)]"
          style={{ top: `${i * 88 + 14}px`, right: `${[0, 34, 8][i]}px`, transform: `rotate(${[-2, 1.5, -1][i]}deg)` }}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-signal/15 text-signal"><c.icon size={18} /></span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold">{c.t}</span>
            <span className="block text-xs text-paper/60">{c.d}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
