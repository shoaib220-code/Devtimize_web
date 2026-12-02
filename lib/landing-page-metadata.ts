import { Metadata } from 'next';
import { ogImage } from '@/lib/og';
import { landingPages, LandingPageData } from '@/lib/landing-pages-data';
import { PUBLIC_PRICING_RANGE } from '@/lib/ai-receptionist-data';
import { canonicalUrl, faqSchema, serviceSchema } from '@/lib/seo';

export function getLandingPage(slug: string): LandingPageData {
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) {
    throw new Error(`Landing page not found for slug: ${slug}`);
  }
  return page;
}

export function buildLandingPageMetadata(page: LandingPageData): Metadata {
  const url = canonicalUrl(`/${page.slug}`);
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: 'Devtimize',
      locale: 'en_US',
      type: 'website',
      images: ogImage(page.ogTitle, page.ogSubtitle),
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
      images: ogImage(page.ogTitle, page.ogSubtitle),
    },
  };
}

export function buildFaqSchema(page: LandingPageData) {
  return faqSchema(page.faqs);
}

/** Countries a landing page targets, from explicit data or the slug suffix. */
export function landingAreaServed(page: LandingPageData): string[] {
  if (page.areaServed) return page.areaServed;
  if (page.slug.endsWith('-kuwait')) return ['Kuwait'];
  if (page.slug.endsWith('-uk')) return ['United Kingdom'];
  return ['Kuwait', 'United Kingdom', 'United States', 'Canada', 'Australia'];
}

// Landing pages price via a range, not a fixed price — AggregateOffer is the
// schema.org-correct pattern. Only the AI-receptionist pages carry an offer;
// SEO/web pages are quoted after a call, so they publish no price in schema.
export function buildServiceSchema(page: LandingPageData) {
  const isReceptionist = page.slug.startsWith('ai-receptionist');
  return serviceSchema({
    name: page.ogTitle,
    description: page.metaDescription,
    path: `/${page.slug}`,
    areaServed: landingAreaServed(page),
    offers: isReceptionist
      ? { currency: PUBLIC_PRICING_RANGE.currency, low: PUBLIC_PRICING_RANGE.monthlyLow, high: PUBLIC_PRICING_RANGE.monthlyHigh }
      : undefined,
  });
}

/** Service + FAQPage JSON-LD. (BreadcrumbList is emitted by the visible <Breadcrumbs/>.) */
export function buildLandingSchemas(page: LandingPageData) {
  return [buildServiceSchema(page), buildFaqSchema(page)];
}
