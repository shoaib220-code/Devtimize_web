import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import locations from '@/content/data/locations.json';
import { Reveal } from '@/components/Reveal';

export function Markets() {
  const { KUWAIT_LINKS, UK_LINKS } = locations.linkGroups;
  const cols = [
    { name: 'Kuwait', text: 'Bilingual Arabic and English websites, local SEO and AI receptionists for businesses across Kuwait.', links: KUWAIT_LINKS },
    { name: 'United Kingdom', text: 'Fast custom websites, technical SEO and AI call answering for UK small businesses, law firms and dental practices.', links: UK_LINKS },
  ];
  return (
    <section className="bg-paper-2 py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal-deep">Where we work</p>
          <h2 className="font-display max-w-3xl text-4xl font-bold md:text-6xl">Two focus markets, built for local search.</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {cols.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.1} className="rounded-3xl border border-line bg-card p-8 md:p-10">
              <h3 className="font-display text-3xl font-bold">{c.name}</h3>
              <p className="mt-3 text-muted">{c.text}</p>
              <ul className="mt-6 space-y-1">
                {c.links.map((l: { href: string; label: string }) => (
                  <li key={l.href}>
                    <Link href={l.href} className="group flex items-center justify-between border-b border-line py-3 font-medium hover:text-signal-deep">
                      {l.label}
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
