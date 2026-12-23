import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ogImage } from '@/lib/og';
import { canonicalUrl, serviceSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { PageIntro } from '@/components/seo/PageIntro';
import { Section } from '@/components/seo/Sections';
import { FaqSection } from '@/components/seo/FaqSection';
import { hub } from '@/lib/trades/hub';
import { trades, SERVICE_SLUGS } from '@/lib/trades';
import { SERVICE_LABEL } from '@/components/trades/TradeViews';
import { AtAGlance } from '@/components/trades/AtAGlance';

const PATH = '/home-service-marketing';

export const metadata: Metadata = {
  title: { absolute: hub.metaTitle },
  description: hub.metaDescription,
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: {
    title: hub.metaTitle,
    description: hub.metaDescription,
    url: canonicalUrl(PATH),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('Home Service Marketing', 'Website · Google · AI receptionist'),
  },
  twitter: { card: 'summary_large_image', title: hub.metaTitle, description: hub.metaDescription, images: ogImage('Home Service Marketing', 'Website · Google · AI receptionist') },
};

export default function HomeServiceMarketingPage() {
  const wa = `https://wa.me/923104745649?text=${encodeURIComponent('Hi, I saw your home service marketing page and would like a free audit.')}`;
  return (
    <>
      <JsonLd data={serviceSchema({ name: hub.h1, serviceType: 'Home service marketing', description: hub.metaDescription, path: PATH, areaServed: ['United States'] })} />
      <PageIntro kicker={hub.kicker} h1={hub.h1} trail={[{ name: 'Home service marketing', path: PATH }]}>
        <p>{hub.answer}</p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link href="/contact?service=website-seo" className="inline-flex items-center gap-3 px-7 py-3.5 bg-signal text-white font-bold rounded-xl hover:gap-4 transition-all">
            {hub.cta.label}
          </Link>
          <a href={wa} className="inline-flex items-center gap-3 px-7 py-3.5 border border-white/30 text-paper font-bold rounded-xl hover:border-signal transition-colors">
            <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
          </a>
        </div>
      </PageIntro>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-16 pb-24">
        <AtAGlance
          glance={{
            forWhom: 'US home-service businesses such as handymen and electricians',
            included: 'Website, Google Business Profile and local SEO, plus an optional AI receptionist',
            price: 'Growth Package from $1,500; AI receptionist $1,000 to $3,000 setup and $250 to $1,200 a month',
            timeline: 'Website and SEO scope agreed in writing first; AI receptionist set up within 48 hours of agreeing the scope',
          }}
        />
        {hub.sections.map((s) => (
          <div key={s.question}>
            <Section section={{ heading: s.question, paragraphs: s.paragraphs, bullets: s.bullets }} />
            {s.question === 'How is each trade different?' && (
              <div className="grid md:grid-cols-2 gap-6 mb-16">
                {trades.map((t) => (
                  <div key={t.slug} className="p-8 bg-bg-surface border border-bg-stroke rounded-3xl">
                    <h3 className="font-display text-2xl font-bold text-text-primary mb-3">
                      <Link href={`/${t.slug}`} className="hover:text-acid-cyan transition-colors">{t.plural}</Link>
                    </h3>
                    <p className="text-text-secondary leading-relaxed mb-3">{t.hub.blurb}</p>
                    <p className="text-sm text-text-muted mb-5"><strong className="text-text-secondary">How the phone rings: </strong>{t.hub.callPattern}</p>
                    <ul className="flex flex-wrap gap-3">
                      {SERVICE_SLUGS.map((sv) => (
                        <li key={sv}>
                          <Link href={`/${t.slug}/${sv}`} className="px-4 py-2 bg-bg-base border border-bg-stroke rounded-full text-sm text-text-secondary hover:text-acid-cyan hover:border-acid-cyan/50 transition-colors">
                            {SERVICE_LABEL[sv]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        <FaqSection faqs={hub.faqs} heading="Home service marketing FAQ" className="px-0 sm:px-0 md:px-0 mx-0 mb-20" />

        <div className="bg-grad-brand rounded-3xl p-10 md:p-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5">{hub.cta.heading}</h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">{hub.cta.text}</p>
          <Link href="/contact?service=website-seo" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-ink font-bold rounded-xl hover:gap-5 transition-all">
            {hub.cta.label} <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
