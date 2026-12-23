import Link from 'next/link';
import { HeroArt } from '@/components/ui/HeroArt';
import { CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react';
import type { IndustryPage } from '@/lib/industry-content';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RichText } from '@/components/seo/RichText';
import { Section } from '@/components/seo/Sections';
import { GlanceBox, Byline } from '@/components/seo/GlanceBox';
import { FaqSection } from '@/components/seo/FaqSection';
import { RecentWork } from '@/components/seo/RecentWork';
import { industryWork } from '@/lib/related-work';
import { industryGuides } from '@/lib/related-links';
import { contactHref } from '@/lib/contact-options';

/** Server-rendered, data-driven industry page. Content lives in lib/industry-content.ts. */
export function IndustryContent({ page }: { page: IndustryPage }) {
  const wa = encodeURIComponent(`Hi, I saw your ${page.breadcrumbLabel.toLowerCase()} page and would like a quote.`);
  return (
    <div className="pt-28 pb-24">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <HeroArt />
        <Breadcrumbs trail={[{ name: page.breadcrumbLabel, path: `/industries/${page.slug}` }]} className="mb-10" />

        {/* Hero */}
        <div className="mb-20">
          <span className="font-mono text-[11px] text-acid-cyan tracking-[0.25em] uppercase block mb-4">{page.kicker}</span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-6 max-w-5xl">{page.h1}</h1>
          <p className="font-display text-xl md:text-2xl text-acid-cyan mb-6 max-w-3xl">{page.subheading}</p>
          {page.answer && <p className="text-xl text-text-primary max-w-3xl leading-relaxed mb-6">{page.answer}</p>}
          <p className={`text-text-secondary max-w-3xl leading-relaxed mb-10 ${page.answer ? 'text-lg' : 'text-xl'}`}>
            <RichText text={page.lead} />
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href={contactHref('website')} className="inline-flex items-center gap-3 px-8 py-4 bg-acid-cyan text-ink font-bold rounded-xl hover:gap-5 transition-all">
              Get Your Free Growth Audit
            </Link>
            <a
              href={`https://wa.me/923104745649?text=${wa}`}
              className="inline-flex items-center gap-3 px-8 py-4 border border-bg-stroke text-text-primary font-bold rounded-xl hover:border-acid-cyan/60 transition-colors"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {page.glance && <GlanceBox rows={page.glance} updated={page.updated} />}
        {!page.glance && page.updated && <Byline updated={page.updated} className="mb-10" />}

        {/* Pain points */}
        <div className="mb-20">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-12">{page.painHeading}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {page.painPoints.map((p) => (
              <div key={p.title} className="p-8 bg-bg-surface border border-bg-stroke rounded-3xl">
                <h3 className="font-display text-xl font-bold text-text-primary mb-4">{p.title}</h3>
                <p className="text-text-secondary">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-20">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-12">{page.featuresHeading}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {page.features.map((f) => (
              <div key={f.title} className="flex gap-4 p-6 bg-bg-surface border border-bg-stroke rounded-2xl">
                <CheckCircle2 className="text-jade shrink-0 mt-1" size={20} aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-text-primary mb-2">{f.title}</h3>
                  <p className="text-text-secondary text-sm">
                    <RichText text={f.desc} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Long-form, industry-specific sections */}
        {page.sections.map((s) => (
          <Section key={s.heading} section={s} />
        ))}

        <FaqSection faqs={page.faqs} heading={`${page.breadcrumbLabel} FAQ`} className="px-0 sm:px-0 md:px-0 mx-0 mt-20 mb-20" />

        {(() => {
          const w = industryWork(page.slug);
          return <RecentWork heading="Recent work" projects={w.projects} note={w.note} className="mb-20" bare />;
        })()}

        {/* Related */}
        <div className="mb-20">
          <h2 className="font-display text-2xl font-bold text-text-primary mb-6">Related services and guides</h2>
          <div className="flex flex-wrap gap-4">
            {[...page.related, ...industryGuides(page.slug).filter((g) => !page.related.some((r) => r.href === g.href))].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-5 py-3 bg-bg-surface border border-bg-stroke rounded-xl text-text-secondary hover:text-acid-cyan hover:border-acid-cyan/50 transition-colors text-sm"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-grad-brand rounded-3xl p-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">{page.ctaHeading}</h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">{page.ctaText}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href={contactHref('website')} className="inline-flex items-center gap-3 px-8 py-4 bg-white text-ink font-bold rounded-xl hover:gap-5 transition-all">
              Book a Free Call
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link href="/demo" className="inline-flex items-center gap-3 px-8 py-4 border border-white/60 text-white font-bold rounded-xl hover:bg-white/10 transition-colors">
              Watch the AI receptionist demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
