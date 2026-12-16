/**
 * Single source of truth for URLs and structured data.
 *
 * The site serves URLs WITHOUT a trailing slash on the www host
 * (Next.js 308-redirects /path/ -> /path). Every canonical, og:url,
 * sitemap entry and schema URL must come from canonicalUrl() so they
 * can never drift apart again.
 */

export const SITE_URL = 'https://www.devtimize.com';
export const SITE_NAME = 'Devtimize';
export const FOUNDER_NAME = 'Shoaib Liaqat';
export const FOUNDER_LINKEDIN = 'https://pk.linkedin.com/in/shoaib-liaqat-0755363a0';
export const LOGO_URL = `${SITE_URL}/favicon.ico`;

// Real, confirmed profiles only. Add GBP / Clutch URLs here once they exist.
// TODO(Shoaib): add Google Business Profile + Clutch/other directory URLs.
/** The one entity description used for schema, meta and llms.txt. Keep the meaning identical everywhere. */
export const CORE_DESCRIPTION =
  'Devtimize builds websites, Google Business Profile and local SEO, and AI receptionists for US home-service businesses such as handymen and electricians, so they get found on Google and stop missing calls. Also builds custom web apps, automation and AI tools.';

export const KNOWS_ABOUT = [
  'handyman website design',
  'electrician website design',
  'local SEO for contractors',
  'Google Business Profile optimization',
  'AI receptionist for home service businesses',
  'Custom web development',
];

export const SAME_AS = [
  FOUNDER_LINKEDIN,
  'https://www.instagram.com/devtimize/',
  'https://www.facebook.com/p/Devtimize-61579934221770/',
];

/** Absolute canonical URL for a site path. Homepage => https://www.devtimize.com/ */
export function canonicalUrl(path: string = '/'): string {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '');
  if (!clean || clean === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${clean.startsWith('/') ? clean : `/${clean}`}`;
}

/* ---------------------------- JSON-LD builders ---------------------------- */

type Json = Record<string, unknown>;

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(crumbs: Crumb[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: canonicalUrl(c.path),
    })),
  };
}

/** Strip the inline markup used in data files ([label](/path), **bold**) for schema text. */
export function plainText(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\(\/[^)]*\)/g, '$1');
}

export function faqSchema(faqs: { q: string; a: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: plainText(f.q),
      acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) },
    })),
  };
}

/** Inline organization reference (works on every page without relying on a page-local @id). */
const ORG_REF = { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` };

export function websiteSchema(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    publisher: ORG_REF,
    inLanguage: 'en',
  };
}

export function professionalServiceSchema(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: LOGO_URL,
    image: `${SITE_URL}/api/og?title=${encodeURIComponent('Devtimize')}`,
    description:
      CORE_DESCRIPTION,
    email: 'devtimize@gmail.com',
    telephone: '+92-310-4745649',
    founder: { '@type': 'Person', name: FOUNDER_NAME, sameAs: [FOUNDER_LINKEDIN] },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Kuwait' },
    ],
    knowsAbout: KNOWS_ABOUT,
    sameAs: SAME_AS,
  };
}

export interface ServiceSchemaInput {
  name: string;
  description: string;
  path: string;
  /** Country / region names the service is offered in. */
  areaServed: string[];
  serviceType?: string;
  offers?: { currency: string; low: number; high: number };
}

export function serviceSchema(input: ServiceSchemaInput): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    serviceType: input.serviceType ?? input.name,
    description: input.description,
    url: canonicalUrl(input.path),
    provider: ORG_REF,
    areaServed: input.areaServed.map((name) => ({
      '@type': name === 'Worldwide' ? 'Place' : 'Country',
      name,
    })),
    ...(input.offers
      ? {
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: input.offers.currency,
            lowPrice: input.offers.low,
            highPrice: input.offers.high,
          },
        }
      : {}),
  };
}

export interface ArticleSchemaInput {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  authorPath?: string;
}

export function articleSchema(input: ArticleSchemaInput): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.title.slice(0, 110),
    description: input.description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl(input.path) },
    url: canonicalUrl(input.path),
    image: `${SITE_URL}/api/og?title=${encodeURIComponent(input.title)}`,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: {
      '@type': 'Person',
      name: input.authorName,
      url: canonicalUrl(input.authorPath ?? '/about'),
    },
    publisher: ORG_REF,
  };
}
