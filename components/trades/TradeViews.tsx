import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { PageIntro } from '@/components/seo/PageIntro';
import { RichText } from '@/components/seo/RichText';
import { Section, DataTable } from '@/components/seo/Sections';
import { FaqSection } from '@/components/seo/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { serviceSchema } from '@/lib/seo';
import type { Trade, TradeServiceSlug } from '@/lib/trades/types';
import { AtAGlance, type Glance } from '@/components/trades/AtAGlance';
import { contactHref, type ContactServiceSlug } from '@/lib/contact-options';

export const HUB_PATH = '/home-service-marketing';
export const SERVICE_LABEL: Record<TradeServiceSlug, string> = {
  'website-design': 'Website design',
  seo: 'SEO & Google Maps',
  'ai-receptionist': 'AI receptionist',
};
const GROWTH = 'Growth Package from $1,500 (website, Google Business Profile and local SEO), quoted in writing first';
const AI_PRICE = '$1,000 to $3,000 setup and $250 to $1,200 a month, depending on call volume and what it connects to';
const AI_INCLUDED = 'Answers calls in a natural voice, books appointments, takes the caller’s name, number, address and problem, and flags urgent calls to your mobile';

const CONTACT_FOR: Record<TradeServiceSlug, ContactServiceSlug> = { 'website-design': 'website', seo: 'seo', 'ai-receptionist': 'ai-receptionist' };

export function serviceGlance(trade: Trade, service: TradeServiceSlug): Glance {
  const forWhom = `${trade.plural} in the United States who want more calls from Google`;
  if (service === 'ai-receptionist')
    return { forWhom: `${trade.plural} who miss calls while working`, included: AI_INCLUDED, price: AI_PRICE, timeline: 'Setup within 48 hours of agreeing the scope' };
  if (service === 'seo')
    return { forWhom, included: 'Google Business Profile tuning, a page for each job and area, a review routine and technical fixes', price: GROWTH, timeline: 'Rankings typically take a few months to move; no position is guaranteed' };
  return { forWhom, included: 'A website with a page for each job, click-to-call and text buttons, a quote form, your service area and real photos', price: GROWTH, timeline: 'Agreed in the written quote before work starts' };
}

export function homeGlance(trade: Trade): Glance {
  return { forWhom: `${trade.plural} in the United States`, included: 'Website, Google Business Profile and local SEO, plus an optional AI receptionist', price: `${GROWTH}; AI receptionist ${AI_PRICE}`, timeline: 'Website and SEO scope agreed in writing first; AI receptionist set up within 48 hours of agreeing the scope' };
}

const SERVICES: TradeServiceSlug[] = ['website-design', 'seo', 'ai-receptionist'];

/** Placeholder slots are only drawn while previewing. On the live site an unfilled slot renders nothing. */
const showPlaceholders = process.env.NODE_ENV === 'development' || process.env.VERCEL_ENV === 'preview';

const wa = (text: string) => `https://wa.me/923104745649?text=${encodeURIComponent(text)}`;

function PlaceholderSlot({ token, label }: { token: string; label: string }) {
  if (!showPlaceholders) return null;
  return (
    <div className="rounded-2xl border-2 border-dashed border-signal/60 bg-signal/5 p-6 text-sm text-text-secondary">
      <p className="font-mono text-[11px] uppercase tracking-widest text-signal mb-2">Placeholder, not shown on the live site</p>
      <p>{label}: <code className="font-mono text-text-primary">{token}</code></p>
    </div>
  );
}

function Proof({ trade }: { trade: Trade }) {
  const { proof } = trade;
  const hasSlot = showPlaceholders && (proof.testimonialPlaceholder || proof.caseStudyPlaceholder);
  if (proof.kind !== 'case-study' && !hasSlot) return null;
  return (
    <section className="mb-20 max-w-4xl" aria-label={`${trade.name} proof`}>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-6">What have we done for {/^[aeiou]/i.test(trade.name) ? 'an' : 'a'} {trade.name.toLowerCase()}?</h2>
      <div className="space-y-5">
        {proof.kind === 'case-study' && proof.caseStudy && (
          <div className="p-8 bg-bg-surface border border-bg-stroke rounded-3xl">
            <h3 className="font-display text-xl font-bold text-text-primary mb-3">{proof.caseStudy.title}</h3>
            <p className="text-text-secondary leading-relaxed mb-5">{proof.caseStudy.summary}</p>
            <Link href={proof.caseStudy.href} className="inline-flex items-center gap-2 text-acid-cyan font-semibold hover:gap-3 transition-all">
              Read the full case study <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
        {proof.caseStudyPlaceholder && <PlaceholderSlot token={proof.caseStudyPlaceholder} label="Case study" />}
        <PlaceholderSlot token={proof.testimonialPlaceholder} label="Client testimonial" />
      </div>
    </section>
  );
}

function CtaBlock({ heading, text, label, wa: waText, contact }: { heading: string; text: string; label: string; wa: string; contact: ContactServiceSlug }) {
  return (
    <div className="bg-grad-brand rounded-3xl p-10 md:p-12 text-center">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5">{heading}</h2>
      <p className="text-white/80 mb-8 max-w-2xl mx-auto">{text}</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href={contactHref(contact)} className="inline-flex items-center gap-3 px-8 py-4 bg-white text-ink font-bold rounded-xl hover:gap-5 transition-all">
          {label} <ArrowRight size={20} aria-hidden="true" />
        </Link>
        <a href={wa(waText)} className="inline-flex items-center gap-3 px-8 py-4 border border-white/60 text-white font-bold rounded-xl hover:bg-white/10 transition-colors">
          <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}

const linkCls =
  'px-5 py-3 bg-bg-surface border border-bg-stroke rounded-xl text-text-secondary hover:text-acid-cyan hover:border-acid-cyan/50 transition-colors text-sm';

/** /[trade]/[service] */
export function TradeServiceView({ trade, service }: { trade: Trade; service: TradeServiceSlug }) {
  const page = trade.services[service];
  const path = `/${trade.slug}/${service}`;
  const others = SERVICES.filter((s) => s !== service);
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: page.h1,
          serviceType: `${trade.name} ${SERVICE_LABEL[service]}`,
          description: page.metaDescription,
          path,
          areaServed: ['United States'],
        })}
      />
      <PageIntro
        kicker={page.kicker}
        h1={page.h1}
        trail={[
          { name: 'Home service marketing', path: HUB_PATH },
          { name: trade.plural, path: `/${trade.slug}` },
          { name: SERVICE_LABEL[service], path },
        ]}
      >
        <p>{page.answer}</p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link href={contactHref(CONTACT_FOR[service])} className="inline-flex items-center gap-3 px-7 py-3.5 bg-signal text-white font-bold rounded-xl hover:gap-4 transition-all">
            {page.cta.label}
          </Link>
          <a href={wa(`Hi, I saw your ${trade.name.toLowerCase()} ${SERVICE_LABEL[service].toLowerCase()} page and would like a quote.`)} className="inline-flex items-center gap-3 px-7 py-3.5 border border-white/30 text-paper font-bold rounded-xl hover:border-signal transition-colors">
            <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
          </a>
        </div>
      </PageIntro>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-16 pb-24">
        <AtAGlance glance={serviceGlance(trade, service)} updated={page.updated ?? trade.updated} />
        {page.sections.map((s) => (
          <Section key={s.question} section={{ heading: s.question, paragraphs: s.paragraphs, bullets: s.bullets, steps: s.steps }} />
        ))}

        {page.table && (
          <section className="mb-16 max-w-4xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4">{page.table.heading}</h2>
            <p className="text-text-secondary text-lg leading-relaxed mb-6">{page.table.intro}</p>
            <DataTable table={{ headers: page.table.headers, rows: page.table.rows }} />
            <p className="mt-3 text-sm text-text-muted">{page.table.note}</p>
          </section>
        )}

        {page.whatYouGet && (
          <section className="mb-16 max-w-4xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4">{page.whatYouGet.heading}</h2>
            <p className="text-text-secondary text-lg leading-relaxed mb-4">{page.whatYouGet.intro}</p>
            <ul className="list-disc pl-6 space-y-2 text-text-secondary text-lg leading-relaxed">
              {page.whatYouGet.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
        )}

        <Proof trade={trade} />

        <FaqSection faqs={page.faqs} heading={`${trade.name} ${SERVICE_LABEL[service].toLowerCase()} FAQ`} className="px-0 sm:px-0 md:px-0 mx-0 mb-20" />

        <div className="mb-20">
          <h2 className="font-display text-2xl font-bold text-text-primary mb-6">More for {trade.plural.toLowerCase()}</h2>
          <div className="flex flex-wrap gap-4">
            <Link href={`/${trade.slug}`} className={linkCls}>All {trade.name.toLowerCase()} marketing</Link>
            {others.map((s) => (
              <Link key={s} href={`/${trade.slug}/${s}`} className={linkCls}>{trade.name} {SERVICE_LABEL[s].toLowerCase()}</Link>
            ))}
            {trade.related.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls}>{l.label}</Link>
            ))}
            <Link href={HUB_PATH} className={linkCls}>Home service marketing overview</Link>
          </div>
        </div>

        <CtaBlock {...page.cta} contact={CONTACT_FOR[service]} wa={`Hi, I saw your ${trade.name.toLowerCase()} page and would like a quote.`} />
      </div>
    </>
  );
}

/** /[trade] */
export function TradeHomeView({ trade }: { trade: Trade }) {
  const path = `/${trade.slug}`;
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: trade.home.h1,
          serviceType: `${trade.name} marketing`,
          description: trade.home.metaDescription,
          path,
          areaServed: ['United States'],
        })}
      />
      <PageIntro
        kicker={`${trade.plural}`}
        h1={trade.home.h1}
        trail={[
          { name: 'Home service marketing', path: HUB_PATH },
          { name: trade.plural, path },
        ]}
      >
        <p>{trade.home.answer}</p>
      </PageIntro>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-16 pb-24">
        <AtAGlance glance={homeGlance(trade)} updated={trade.updated} />
        <section className="mb-20">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-10">What costs {trade.plural.toLowerCase()} jobs online?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {trade.painPoints.map((p) => (
              <div key={p.title} className="p-8 bg-bg-surface border border-bg-stroke rounded-3xl">
                <h3 className="font-display text-xl font-bold text-text-primary mb-3">{p.title}</h3>
                <p className="text-text-secondary leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20 max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-6">When do {trade.plural.toLowerCase()} get their calls?</h2>
          <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
            <p><strong className="text-text-primary">Emergencies. </strong>{trade.callPatterns.emergencies}</p>
            <p><strong className="text-text-primary">Through the year. </strong>{trade.callPatterns.seasonality}</p>
            <p><strong className="text-text-primary">After hours. </strong>{trade.callPatterns.afterHours}</p>
          </div>
        </section>

        <section className="mb-20 max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-6">What do a {trade.name.toLowerCase()}’s customers search for?</h2>
          <ul className="flex flex-wrap gap-3">
            {trade.customerSearches.map((q) => (
              <li key={q} className="px-4 py-2 bg-bg-surface border border-bg-stroke rounded-full text-text-secondary text-sm">{q}</li>
            ))}
          </ul>
        </section>

        <section className="mb-20">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-10">How do we help a {trade.name.toLowerCase()}?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <Link key={s} href={`/${trade.slug}/${s}`} className="group p-8 bg-bg-surface border border-bg-stroke rounded-3xl hover:border-acid-cyan/50 transition-colors">
                <h3 className="font-display text-xl font-bold text-text-primary mb-3">{trade.name} {SERVICE_LABEL[s].toLowerCase()}</h3>
                <p className="text-text-secondary leading-relaxed mb-5">{trade.services[s].answer.split('. ')[0]}.</p>
                <span className="inline-flex items-center gap-2 text-acid-cyan font-semibold group-hover:gap-3 transition-all">Read more <ArrowRight size={16} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>

        <Proof trade={trade} />

        <div className="mb-20">
          <div className="flex flex-wrap gap-4">
            {trade.related.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls}>{l.label}</Link>
            ))}
            <Link href={HUB_PATH} className={linkCls}>Home service marketing overview</Link>
          </div>
        </div>

        <CtaBlock
          contact="website-seo"
          heading={`Get more ${trade.name.toLowerCase()} jobs`}
          text="Get a free website and Google profile audit. We will show you what is holding your business back and what to fix first."
          label="Get a free website & Google profile audit"
          wa={`Hi, I saw your ${trade.name.toLowerCase()} marketing page and would like a free audit.`}
        />
      </div>
    </>
  );
}
