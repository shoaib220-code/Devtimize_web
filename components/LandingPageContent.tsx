'use client';

import React, { useState } from 'react';
import { HeroArt } from '@/components/ui/HeroArt';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, ChevronDown, ChevronUp, Quote, MessageCircle } from 'lucide-react';
import { trackCTAClick } from '@/utils/analytics';
import type { LandingPageData } from '@/lib/landing-pages-data';
import { PAGE_RELATED } from '@/lib/related-links';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RichText } from '@/components/seo/RichText';
import { DataTable, Section } from '@/components/seo/Sections';
import { GlanceBox, Byline } from '@/components/seo/GlanceBox';
import { contactHref, serviceForLandingPage } from '@/lib/contact-options';

// TODO(Shoaib): replace with a dedicated Kuwait WhatsApp number if you get one.
const WHATSAPP_NUMBER = '923104745649';

export const LandingPageContent = ({ data }: { data: LandingPageData }) => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const related = PAGE_RELATED[data.slug];
  const waText = encodeURIComponent(
    data.whatsappText ?? `Hi, I found your page "${data.ogTitle}" and would like to talk about my project.`,
  );

  return (
    <div className="pt-28 pb-24">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <HeroArt />
        <Breadcrumbs
          trail={[{ name: data.breadcrumbLabel ?? data.ogTitle, path: `/${data.slug}` }]}
          className="mb-10"
        />

        {/* HERO */}
        <div className="mb-16">
          <span className="font-mono text-[11px] text-acid-cyan tracking-[0.25em] uppercase block mb-4">
            {data.kicker}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-6 max-w-5xl">
            {data.h1}
          </h1>
          {data.subheading && !data.heroDemoLink && (
            <p className="font-display text-xl md:text-2xl text-acid-cyan mb-6 max-w-3xl">{data.subheading}</p>
          )}
          {data.answer && <p className="text-xl text-text-primary max-w-3xl leading-relaxed mb-6">{data.answer}</p>}
          {data.heroDemoLink && (
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <Link
                href={contactHref(serviceForLandingPage(data.slug))}
                onClick={() => trackCTAClick(data.ctaLabel, `landing_${data.slug}`)}
                className="inline-flex items-center gap-3 px-8 py-4 bg-acid-cyan text-ink font-bold rounded-xl hover:gap-5 transition-all"
              >
                {data.ctaLabel}
              </Link>
              <Link href="/demo" className="font-bold text-text-primary underline underline-offset-4 hover:text-acid-cyan transition-colors">
                Hear the live demo
              </Link>
            </div>
          )}
          <p className={`text-text-secondary max-w-3xl leading-relaxed mb-10 ${data.answer ? 'text-lg' : 'text-xl'}`}>{data.painParagraph}</p>
          {!data.heroDemoLink && (
          <div className="flex flex-wrap gap-4">
            <Link
              href={contactHref(serviceForLandingPage(data.slug))}
              onClick={() => trackCTAClick(data.ctaLabel, `landing_${data.slug}`)}
              className="inline-flex items-center gap-3 px-8 py-4 bg-acid-cyan text-ink font-bold rounded-xl hover:gap-5 transition-all"
            >
              {data.ctaLabel}
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
              data-link-location={`landing_${data.slug}`}
              className="inline-flex items-center gap-3 px-8 py-4 border border-bg-stroke text-text-primary font-bold rounded-xl hover:border-acid-cyan/60 transition-colors"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
          )}
        </div>

        {data.glance && <GlanceBox rows={data.glance} updated={data.updated} />}
        {!data.glance && data.updated && <Byline updated={data.updated} className="mb-10" />}

        {/* INTRO (market / cities named up front) */}
        {data.intro && (
          <div className="mb-16 max-w-4xl space-y-4 text-text-secondary text-lg leading-relaxed">
            {data.intro.map((p, i) => (
              <p key={i}>
                <RichText text={p} />
              </p>
            ))}
          </div>
        )}

        {/* WHAT IT FIXES */}
        <div className="mb-20 bg-bg-surface border border-bg-stroke rounded-3xl p-10 md:p-12">
          <h2 className="font-display text-3xl font-bold text-text-primary mb-4">
            {data.whatItFixesHeading || 'What This Fixes'}
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed">{data.whatItFixes}</p>
        </div>

        {/* LONG-FORM SECTIONS */}
        {data.sections?.map((s) => <Section key={s.heading} section={s} />)}

        {/* SOCIAL PROOF */}
        <div className="mb-20 mt-20">
          <div className="bg-bg-surface border border-bg-stroke rounded-3xl p-10 md:p-12 relative overflow-hidden">
            <Quote className="absolute top-8 right-8 text-acid-cyan/10" size={80} aria-hidden="true" />
            {data.socialProofQuote && (
              <>
                <p className="text-xl md:text-2xl text-text-primary leading-relaxed mb-6 relative z-10">
                  &quot;{data.socialProofQuote.text}&quot;
                </p>
                <p className="text-text-secondary font-mono text-sm mb-8">— {data.socialProofQuote.author}</p>
                <div className="h-[1px] w-full bg-bg-stroke mb-8" />
              </>
            )}
            <p className="text-text-secondary leading-relaxed mb-4">{data.socialProofCaseStudy}</p>
            <Link href="/blog/parker-electrical-solutions-seo-case-study" className="text-acid-cyan font-mono text-sm hover:underline">
              Read the full case study →
            </Link>
          </div>
        </div>

        {/* COST OF INACTION */}
        {!data.hideBlocks?.includes('costOfInaction') && (
        <div className="mb-20">
          <h2 className="font-display text-3xl font-bold text-text-primary mb-4 text-center">
            What This Is Already Costing You
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed max-w-3xl mx-auto text-center">
            {data.costOfInaction}
          </p>
        </div>
        )}

        {/* VALUE STACK */}
        <div className="mb-20">
          <h2 className="font-display text-4xl font-bold text-text-primary mb-12 text-center">What&apos;s Included</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {data.valueStack.map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-bg-surface border border-bg-stroke rounded-2xl">
                <CheckCircle2 className="text-jade shrink-0" size={20} aria-hidden="true" />
                <p className="text-text-secondary">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* COMPARISON TABLE */}
        {!data.hideBlocks?.includes('comparison') && (
        <div className="mb-20">
          <h2 className="font-display text-4xl font-bold text-text-primary mb-12 text-center">How This Compares</h2>
          <DataTable table={data.comparisonTable} />
        </div>
        )}

        {/* INVESTMENT */}
        <div id="pricing" className="mb-20">
          <h2 className="font-display text-4xl font-bold text-text-primary mb-12 text-center">The Investment</h2>
          <div className="max-w-2xl mx-auto p-10 bg-bg-surface border border-bg-stroke rounded-3xl text-center">
            <p className="font-display text-3xl md:text-4xl font-bold text-acid-cyan mb-4">{data.investmentHeadline}</p>
            <p className="text-text-secondary mb-8">{data.investmentNote}</p>
            <div className="flex items-center justify-center gap-2 text-jade text-sm font-mono mb-8">
              <CheckCircle2 size={16} aria-hidden="true" />
              {data.riskReversal}
            </div>
            <Link
              href={contactHref(serviceForLandingPage(data.slug))}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-acid-cyan text-ink font-bold rounded-xl hover:gap-4 transition-all"
              onClick={() => trackCTAClick(data.ctaLabel, `landing_${data.slug}_pricing`)}
            >
              {data.ctaLabel}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-20">
          <h2 className="font-display text-4xl font-bold text-text-primary mb-12 text-center">Common Questions</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {data.faqs.map((faq, i) => (
              <div key={i} className="border border-bg-stroke rounded-2xl overflow-hidden bg-bg-surface hover:border-acid-cyan/50 transition-colors">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  aria-expanded={expandedFaq === i}
                  className="w-full p-6 flex items-center justify-between text-left group"
                >
                  <h3 className="font-bold text-text-primary group-hover:text-acid-cyan transition-colors">{faq.q}</h3>
                  {expandedFaq === i ? (
                    <ChevronUp className="text-acid-cyan shrink-0" size={20} aria-hidden="true" />
                  ) : (
                    <ChevronDown className="text-text-secondary group-hover:text-acid-cyan transition-colors shrink-0" size={20} aria-hidden="true" />
                  )}
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                  style={{ gridTemplateRows: expandedFaq === i ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 text-text-secondary leading-relaxed border-t border-bg-stroke pt-4">
                      <RichText text={faq.a} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RELATED (data-driven: lib/related-links.ts) */}
        <div className="mb-20 max-w-5xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-text-primary mb-8 text-center">Related Services, Work &amp; Guides</h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            {related && (
              <>
                <div className="p-6 bg-bg-surface border border-bg-stroke rounded-2xl">
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-text-muted mb-3">Service &amp; industries</h3>
                  <ul className="space-y-2">
                    {[related.service, ...related.industries].map((l) => (
                      <li key={l.href}><Link href={l.href} className="text-text-secondary hover:text-acid-cyan transition-colors">{l.label}</Link></li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 bg-bg-surface border border-bg-stroke rounded-2xl">
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-text-muted mb-3">Projects &amp; articles</h3>
                  <ul className="space-y-2">
                    {[...related.projects, ...related.posts].map((l) => (
                      <li key={l.href}><Link href={l.href} className="text-text-secondary hover:text-acid-cyan transition-colors">{l.label}</Link></li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {[...data.internalLinks, ...(related?.siblings ?? [])]
              .filter((l, i, arr) => arr.findIndex((x) => x.href === l.href) === i)
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-5 py-3 bg-bg-surface border border-bg-stroke rounded-xl text-text-secondary hover:text-acid-cyan hover:border-acid-cyan/50 transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            <Link
              href="/"
              className="px-5 py-3 bg-bg-surface border border-bg-stroke rounded-xl text-text-secondary hover:text-acid-cyan hover:border-acid-cyan/50 transition-colors text-sm"
            >
              Home
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-grad-brand rounded-3xl p-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">Ready to Stop Losing Business to This?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href={contactHref(serviceForLandingPage(data.slug))} className="inline-flex items-center gap-3 px-8 py-4 bg-white text-ink font-bold rounded-xl hover:gap-5 transition-all">
              {data.ctaLabel}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link href="/demo" className="inline-flex items-center gap-3 px-8 py-4 border border-white/60 text-white font-bold rounded-xl hover:bg-white/10 transition-colors">
              Watch the demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
