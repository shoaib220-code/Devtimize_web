import { Metadata } from 'next';
import Link from 'next/link';
import { ogImage } from '@/lib/og';
import { ServicesPageContent } from '@/components/ServicesPageContent';
import { JsonLd } from '@/components/JsonLd';
import { ProseSection } from '@/components/seo/ProseSection';
import { servicesFaqs } from '@/lib/services-faq';
import { services } from '@/lib/services-data';
import { KUWAIT_LINKS, UK_LINKS, EXTRA_SERVICE_LINKS } from '@/lib/related-links';
import { canonicalUrl, faqSchema } from '@/lib/seo';

const TITLE = 'Web, Mobile, AI & SEO Services | Devtimize Studio';
const DESCRIPTION =
  'Web development, mobile and desktop apps, AI automation, APIs, cloud and SEO from Devtimize. For Kuwait, the UK and beyond. See pricing ranges and get a quote.';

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
  { label: 'Roofing websites', href: '/industries/roofing-websites' },
  { label: 'Med spa websites', href: '/industries/medspa-websites' },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqSchema(servicesFaqs)} />
      <ServicesPageContent />
      <ProseSection heading="All services at a glance" className="pb-12">
        <ul>
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`}>{s.title}</Link> — {s.desc}
            </li>
          ))}
          <li>
            <Link href="/ai-receptionist">AI receptionist</Link> — answers calls 24/7 and books appointments for local businesses.
          </li>
        </ul>
      </ProseSection>
      <ProseSection heading="Services by market" className="pb-12">
        <p>Dedicated pages for the two markets we focus on, with local-currency pricing guides:</p>
        <div className="grid sm:grid-cols-2 gap-8">
          <div>
            <h3>Kuwait</h3>
            <ul>
              {KUWAIT_LINKS.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>United Kingdom</h3>
            <ul>
              {UK_LINKS.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <ul>
          {EXTRA_SERVICE_LINKS.map((l) => (
            <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
          ))}
        </ul>
      </ProseSection>
      <ProseSection heading="Services by industry" className="pb-24">
        <ul>
          {INDUSTRY_LINKS.map((l) => (
            <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
          ))}
        </ul>
        <p>
          See our <Link href="/projects">project portfolio</Link>, read the <Link href="/blog/parker-electrical-solutions-seo-case-study">SEO case study</Link> or <Link href="/contact">contact us for a quote</Link>.
        </p>
      </ProseSection>
    </>
  );
}
