import { Metadata } from 'next';
import Link from 'next/link';
import { ogImage } from '@/lib/og';
import { ServicesPageContent } from '@/components/ServicesPageContent';
import { JsonLd } from '@/components/JsonLd';
import { ArrowUpRight } from 'lucide-react';
import { servicesFaqs } from '@/lib/services-faq';
import { services } from '@/lib/services-data';
import { KUWAIT_LINKS, UK_LINKS, EXTRA_SERVICE_LINKS } from '@/lib/related-links';
import { canonicalUrl, faqSchema } from '@/lib/seo';

const TITLE = 'Websites, SEO & AI Receptionists for Trades | Devtimize';
const DESCRIPTION =
  'Websites, Google Business Profile and local SEO, and AI receptionists for handymen, electricians and other trades. Also custom apps, automation and AI. See pricing.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl('/services') },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalUrl('/services'),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('Our Services', 'Web · Mobile · AI · SEO'),
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ogImage('Our Services', 'Web · Mobile · AI · SEO') },
};

const INDUSTRY_LINKS = [
  { label: 'Dental website design', href: '/industries/dentist-websites' },
  { label: 'Law firm websites', href: '/industries/lawyer-websites' },
  { label: 'Real estate websites', href: '/industries/real-estate-websites' },
  { label: 'Restaurant websites', href: '/industries/restaurant-websites' },
  { label: 'HVAC websites', href: '/industries/hvac-websites' },
  { label: 'Plumber websites', href: '/industries/plumber-websites' },
  { label: 'Handyman websites', href: '/handyman/website-design' },
  { label: 'Roofing websites', href: '/industries/roofing-websites' },
  { label: 'Med spa websites', href: '/industries/medspa-websites' },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqSchema(servicesFaqs)} />
      <ServicesPageContent />
      <section className="px-4 pb-24 md:px-10">
        <div className="mx-auto max-w-7xl space-y-16">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-5xl">All services at a glance</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[...services.map((s) => ({ href: `/services/${s.slug}`, title: s.title, desc: s.desc })), { href: '/ai-receptionist', title: 'AI receptionist', desc: 'Answers calls 24/7 and books appointments for local businesses.' }].map((c, i) => (
                <Link key={c.href} href={c.href} className="group flex flex-col rounded-3xl border border-ink/10 bg-white/60 p-6 transition-all hover:-translate-y-1 hover:border-signal hover:bg-white hover:shadow-xl">
                  <span className="font-mono text-xs tracking-widest text-signal">0{i + 1}</span>
                  <span className="font-display mt-3 text-xl font-semibold">{c.title}</span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{c.desc}</span>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-signal-deep">Learn more <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold md:text-5xl">For home-service businesses</h2>
            <p className="mt-3 max-w-2xl text-ink/70">Websites, Google Business Profile and local SEO, and an AI receptionist for handymen, electricians and HVAC contractors, plus law firm marketing.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { label: 'Home-service marketing overview', href: '/home-service-marketing' },
                { label: 'Handyman websites', href: '/handyman/website-design' },
                { label: 'Handyman SEO', href: '/handyman/seo' },
                { label: 'Handyman AI receptionist', href: '/handyman/ai-receptionist' },
                { label: 'Electrician websites', href: '/electrician/website-design' },
                { label: 'Electrician SEO', href: '/electrician/seo' },
                { label: 'Electrician AI receptionist', href: '/electrician/ai-receptionist' },
                { label: 'HVAC websites', href: '/hvac/website-design' },
                { label: 'HVAC SEO', href: '/hvac/seo' },
                { label: 'HVAC AI receptionist', href: '/hvac/ai-receptionist' },
                { label: 'Law firm marketing', href: '/law-firm-marketing' },
                { label: 'Missed call cost calculator', href: '/missed-call-cost-calculator' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-signal hover:text-signal-deep">{l.label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold md:text-5xl">Services by market</h2>
            <p className="mt-3 max-w-2xl text-ink/70">Dedicated pages for the two markets we focus on, with local-currency pricing guides.</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {[{ name: 'Kuwait', tag: 'KWD pricing', links: KUWAIT_LINKS }, { name: 'United Kingdom', tag: 'GBP pricing', links: UK_LINKS }].map((m) => (
                <div key={m.name} className="rounded-3xl bg-ink p-7 text-paper">
                  <div className="flex items-center justify-between"><h3 className="font-display text-2xl font-semibold">{m.name}</h3><span className="rounded-full bg-signal/15 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-signal">{m.tag}</span></div>
                  <ul className="mt-5 divide-y divide-white/10">
                    {m.links.map((l) => (
                      <li key={l.href}><Link href={l.href} className="group flex items-center justify-between gap-4 py-3 text-paper/85 transition-colors hover:text-signal">{l.label}<ArrowUpRight size={16} className="shrink-0 opacity-50 transition-all group-hover:opacity-100" /></Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {EXTRA_SERVICE_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-signal hover:text-signal-deep">{l.label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold md:text-5xl">Services by industry</h2>
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {INDUSTRY_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="group flex items-center justify-between gap-2 rounded-2xl border border-ink/10 bg-white/60 px-5 py-4 font-semibold transition-all hover:-translate-y-0.5 hover:border-signal hover:bg-white">{l.label}<ArrowUpRight size={16} className="shrink-0 text-signal opacity-60 group-hover:opacity-100" /></Link>
              ))}
            </div>
            <p className="mt-8 text-ink/70">
              See our <Link href="/projects" className="font-semibold text-signal-deep underline-offset-4 hover:underline">project portfolio</Link>, read the <Link href="/blog/parker-electrical-solutions-seo-case-study" className="font-semibold text-signal-deep underline-offset-4 hover:underline">SEO case study</Link> or <Link href="/contact" className="font-semibold text-signal-deep underline-offset-4 hover:underline">contact us for a quote</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
