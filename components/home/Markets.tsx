import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const ROUTES = [
  { name: 'US home services', text: 'Websites, Google Business Profile, local SEO and an AI receptionist for handymen, electricians, HVAC and other trades.', href: '/home-service-marketing', link: 'Home service marketing' },
  { name: 'UK law firms', text: 'AI call answering that takes intake details, flags urgent matters and books consultations for solicitors.', href: '/ai-receptionist-law-firms-uk', link: 'AI answering service for law firms' },
  { name: 'Kuwait businesses', text: 'SEO for Kuwait businesses, so local customers can find you on Google in Arabic and English.', href: '/seo-services-kuwait', link: 'SEO services in Kuwait' },
];

export function Markets() {
  return (
    <section className="bg-paper-2 py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal-deep">Who we help</p>
          <h2 className="font-display max-w-3xl text-4xl font-bold md:text-6xl">Three routes. Pick the one that fits.</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ROUTES.map((r, i) => (
            <Reveal key={r.href} delay={i * 0.1} className="flex flex-col rounded-3xl border border-line bg-card p-8">
              <h3 className="font-display text-2xl font-bold md:text-3xl">{r.name}</h3>
              <p className="mt-3 flex-1 text-muted">{r.text}</p>
              <Link href={r.href} className="group mt-8 flex items-center justify-between border-t border-line pt-4 font-medium hover:text-signal-deep">
                {r.link}
                <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-muted">
          Run a trade or local business in Britain? See our <Link href="/seo-services-uk" className="font-medium text-ink underline underline-offset-4 hover:text-signal-deep">SEO services for UK small businesses</Link>. Electricians can see how we handle <Link href="/electrician/seo" className="font-medium text-ink underline underline-offset-4 hover:text-signal-deep">SEO for electricians</Link>, and handymen can start with{' '}
          <Link href="/blog/how-do-handymen-get-more-calls-from-google-maps" className="font-medium text-ink underline underline-offset-4 hover:text-signal-deep">how to get more calls from Google Maps</Link>.
        </p>
      </div>
    </section>
  );
}
