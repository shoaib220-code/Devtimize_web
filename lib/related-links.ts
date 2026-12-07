/**
 * Data-driven internal linking. Footer, homepage, hub pages, location pages and
 * blog posts all read from here so linking is edited in ONE place.
 * Anchor text is descriptive (the keyword), never "click here".
 */

export interface SiteLink {
  label: string;
  href: string;
}

export const KUWAIT_LINKS: SiteLink[] = [
  { label: 'SEO Services in Kuwait', href: '/seo-services-kuwait' },
  { label: 'Website Development in Kuwait', href: '/web-development-kuwait' },
  { label: 'AI Receptionist for Dental Clinics in Kuwait', href: '/ai-receptionist-dental-clinics-kuwait' },
  { label: 'Virtual Receptionist for Law Firms in Kuwait', href: '/ai-receptionist-law-firms-kuwait' },
  { label: 'AI Receptionist for Real Estate in Kuwait', href: '/ai-receptionist-real-estate-kuwait' },
];

export const UK_LINKS: SiteLink[] = [
  { label: 'SEO Services for UK Small Businesses', href: '/seo-services-uk' },
  { label: 'Web Development for UK Small Businesses', href: '/web-development-uk' },
  { label: 'Virtual Receptionist for UK Law Firms', href: '/ai-receptionist-law-firms-uk' },
  { label: 'AI Receptionist for UK Dental Clinics', href: '/ai-receptionist-dental-clinics-uk' },
];

export const EXTRA_SERVICE_LINKS: SiteLink[] = [
  { label: 'AI Automation Services', href: '/ai-automation-services' },
  { label: 'SEO Troubleshooting Service', href: '/seo-troubleshooting' },
  { label: 'AI Receptionist Demo', href: '/demo' },
];

/** Homepage / services-hub location lists. */
export const LOCATION_LINKS: SiteLink[] = [...KUWAIT_LINKS, ...UK_LINKS, ...EXTRA_SERVICE_LINKS];

/** Short footer labels (keeps the column compact). */
export const FOOTER_LOCATION_LINKS: SiteLink[] = [
  { label: 'SEO Kuwait', href: '/seo-services-kuwait' },
  { label: 'Web Development Kuwait', href: '/web-development-kuwait' },
  { label: 'SEO UK', href: '/seo-services-uk' },
  { label: 'Web Development UK', href: '/web-development-uk' },
  { label: 'Law Firm Receptionist (UK)', href: '/ai-receptionist-law-firms-uk' },
  { label: 'Law Firm Receptionist (Kuwait)', href: '/ai-receptionist-law-firms-kuwait' },
  { label: 'Dental Clinics (Kuwait)', href: '/ai-receptionist-dental-clinics-kuwait' },
  { label: 'Dental Clinics (UK)', href: '/ai-receptionist-dental-clinics-uk' },
  { label: 'Real Estate (Kuwait)', href: '/ai-receptionist-real-estate-kuwait' },
  { label: 'AI Automation', href: '/ai-automation-services' },
  { label: 'SEO Troubleshooting', href: '/seo-troubleshooting' },
];

export interface PageRelated {
  /** The core service page this location/niche page supports. */
  service: SiteLink;
  industries: SiteLink[];
  projects: SiteLink[];
  posts: SiteLink[];
  /** Sibling location pages (other market / other service). */
  siblings: SiteLink[];
}

const WEB_SERVICE: SiteLink = { label: 'Web Development services', href: '/services/web-development' };
const AI_SERVICE: SiteLink = { label: 'AI & Automation services', href: '/services/ai-automation' };

const PARKER_POST: SiteLink = { label: 'SEO case study: Parker Electrical Solutions on page 1', href: '/blog/parker-electrical-solutions-seo-case-study' };
const AI_GUIDE_POST: SiteLink = { label: 'AI receptionist for small business: the 2026 guide', href: '/blog/ai-receptionist-for-small-business-2026-guide' };
const COST_POST: SiteLink = { label: 'How much does a small business website cost in 2026?', href: '/blog/how-much-does-a-small-business-website-cost' };

/** Related links per landing-page slug. Used by LandingPageContent. */
export const PAGE_RELATED: Record<string, PageRelated> = {
  'seo-services-kuwait': {
    service: { label: 'SEO-ready web development services', href: '/services/web-development' },
    industries: [
      { label: 'Dental website design', href: '/industries/dentist-websites' },
      { label: 'Real estate websites', href: '/industries/real-estate-websites' },
    ],
    projects: [
      { label: 'Parker Electrical Solutions', href: '/projects/parker-electrical-solutions' },
      { label: 'Electrical Instincts Harlow', href: '/projects/electrical-instincts-harlow' },
    ],
    posts: [PARKER_POST],
    siblings: [
      { label: 'Website development in Kuwait', href: '/web-development-kuwait' },
      { label: 'SEO troubleshooting service', href: '/seo-troubleshooting' },
    ],
  },
  'web-development-kuwait': {
    service: WEB_SERVICE,
    industries: [
      { label: 'Restaurant websites', href: '/industries/restaurant-websites' },
      { label: 'Dental website design', href: '/industries/dentist-websites' },
    ],
    projects: [
      { label: 'Restaurant website build', href: '/projects/restaurant-site' },
      { label: 'E-commerce platform', href: '/projects/ecommerce-platform' },
    ],
    posts: [COST_POST],
    siblings: [
      { label: 'SEO services in Kuwait', href: '/seo-services-kuwait' },
      { label: 'AI receptionist for Kuwait businesses', href: '/ai-receptionist' },
    ],
  },
  'seo-services-uk': {
    service: { label: 'SEO-ready web development services', href: '/services/web-development' },
    industries: [
      { label: 'Plumber websites', href: '/industries/plumber-websites' },
      { label: 'Roofing websites', href: '/industries/roofing-websites' },
    ],
    projects: [
      { label: 'Parker Electrical Solutions', href: '/projects/parker-electrical-solutions' },
      { label: 'Starlit Electrical Birmingham', href: '/projects/starlit-electrical-birmingham' },
    ],
    posts: [PARKER_POST],
    siblings: [
      { label: 'Web development for UK small businesses', href: '/web-development-uk' },
      { label: 'SEO troubleshooting service', href: '/seo-troubleshooting' },
    ],
  },
  'web-development-uk': {
    service: WEB_SERVICE,
    industries: [
      { label: 'Dental website design', href: '/industries/dentist-websites' },
      { label: 'HVAC websites', href: '/industries/hvac-websites' },
    ],
    projects: [
      { label: 'Fix UK Electricians', href: '/projects/fix-uk-electricians' },
      { label: 'Starlit Electrical Birmingham', href: '/projects/starlit-electrical-birmingham' },
    ],
    posts: [COST_POST],
    siblings: [
      { label: 'SEO services for UK small businesses', href: '/seo-services-uk' },
      { label: 'Virtual receptionist for UK law firms', href: '/ai-receptionist-law-firms-uk' },
    ],
  },
  'ai-receptionist-law-firms-uk': {
    service: AI_SERVICE,
    industries: [
      { label: 'Law firm website design', href: '/industries/lawyer-websites' },
      { label: 'AI receptionist overview', href: '/ai-receptionist' },
    ],
    projects: [{ label: 'Chatbot & RAG assistant', href: '/projects/chatbot-rag' }],
    posts: [AI_GUIDE_POST],
    siblings: [
      { label: 'Virtual receptionist for law firms in Kuwait', href: '/ai-receptionist-law-firms-kuwait' },
      { label: 'Watch the AI receptionist demo', href: '/demo' },
    ],
  },
  'ai-receptionist-law-firms-kuwait': {
    service: AI_SERVICE,
    industries: [
      { label: 'Law firm website design', href: '/industries/lawyer-websites' },
      { label: 'AI receptionist overview', href: '/ai-receptionist' },
    ],
    projects: [{ label: 'Chatbot & RAG assistant', href: '/projects/chatbot-rag' }],
    posts: [AI_GUIDE_POST],
    siblings: [
      { label: 'Virtual receptionist for UK law firms', href: '/ai-receptionist-law-firms-uk' },
      { label: 'Watch the AI receptionist demo', href: '/demo' },
    ],
  },
  'ai-receptionist-dental-clinics-kuwait': {
    service: AI_SERVICE,
    industries: [
      { label: 'Dental website design with booking', href: '/industries/dentist-websites' },
      { label: 'AI receptionist overview', href: '/ai-receptionist' },
    ],
    projects: [{ label: 'Aneel Dental Clinic', href: '/projects/aneel-dental-clinic' }],
    posts: [{ label: 'AI receptionist for clinics and medical practices', href: '/blog/ai-receptionist-for-clinics-medical-practices' }],
    siblings: [
      { label: 'AI receptionist for dental clinics in the UK', href: '/ai-receptionist-dental-clinics-uk' },
      { label: 'Website development in Kuwait', href: '/web-development-kuwait' },
    ],
  },
  'ai-receptionist-dental-clinics-uk': {
    service: AI_SERVICE,
    industries: [
      { label: 'Dental website design with booking', href: '/industries/dentist-websites' },
      { label: 'AI receptionist overview', href: '/ai-receptionist' },
    ],
    projects: [{ label: 'Aneel Dental Clinic', href: '/projects/aneel-dental-clinic' }],
    posts: [{ label: 'How much does a dentist website cost?', href: '/blog/how-much-does-dentist-website-cost-uk-us' }],
    siblings: [
      { label: 'AI receptionist for dental clinics in Kuwait', href: '/ai-receptionist-dental-clinics-kuwait' },
      { label: 'Web development for UK small businesses', href: '/web-development-uk' },
    ],
  },
  'ai-receptionist-real-estate-kuwait': {
    service: AI_SERVICE,
    industries: [
      { label: 'Real estate website design', href: '/industries/real-estate-websites' },
      { label: 'AI receptionist overview', href: '/ai-receptionist' },
    ],
    projects: [{ label: 'Chatbot & RAG assistant', href: '/projects/chatbot-rag' }],
    posts: [AI_GUIDE_POST],
    siblings: [
      { label: 'Website development in Kuwait', href: '/web-development-kuwait' },
      { label: 'SEO services in Kuwait', href: '/seo-services-kuwait' },
    ],
  },
  'ai-automation-services': {
    service: AI_SERVICE,
    industries: [{ label: 'AI receptionist overview', href: '/ai-receptionist' }],
    projects: [
      { label: 'Trading bot (backtest + live)', href: '/projects/trading-bot' },
      { label: 'Chatbot & RAG assistant', href: '/projects/chatbot-rag' },
    ],
    posts: [
      { label: 'How much does an AI receptionist cost?', href: '/blog/how-much-does-an-ai-receptionist-cost' },
      { label: 'AI receptionist vs answering service vs hiring', href: '/blog/ai-receptionist-vs-answering-service-vs-hiring' },
    ],
    siblings: [
      { label: 'AI receptionist for small business', href: '/ai-receptionist' },
      { label: 'SEO troubleshooting service', href: '/seo-troubleshooting' },
    ],
  },
};

export interface BlogRelated {
  location: SiteLink;
  service: SiteLink;
}

const DEFAULT_BLOG_RELATED: BlogRelated = {
  location: { label: 'website development in Kuwait', href: '/web-development-kuwait' },
  service: { label: 'custom web development services', href: '/services/web-development' },
};

/** Per-post location + service links (every post links to 1 of each). */
export const BLOG_RELATED: Record<string, BlogRelated> = {
  'how-much-does-an-ai-receptionist-cost': {
    location: { label: 'AI receptionist for UK dental clinics', href: '/ai-receptionist-dental-clinics-uk' },
    service: { label: 'AI receptionist for local businesses', href: '/ai-receptionist' },
  },
  'ai-receptionist-vs-answering-service-vs-hiring': {
    location: { label: 'virtual receptionist for UK law firms and local businesses', href: '/ai-receptionist-law-firms-uk' },
    service: { label: 'AI receptionist for local businesses', href: '/ai-receptionist' },
  },
  'how-much-revenue-does-a-missed-call-cost': {
    location: { label: 'AI receptionist for dental clinics in Kuwait', href: '/ai-receptionist-dental-clinics-kuwait' },
    service: { label: 'AI receptionist for local businesses', href: '/ai-receptionist' },
  },
  'local-seo-for-electricians': {
    location: { label: 'SEO services for UK small businesses', href: '/seo-services-uk' },
    service: { label: 'web development and technical SEO', href: '/services/web-development' },
  },
  'google-business-profile-checklist-local-business': {
    location: { label: 'SEO services in Kuwait', href: '/seo-services-kuwait' },
    service: { label: 'web development and technical SEO', href: '/services/web-development' },
  },
  'how-much-does-a-small-business-website-cost': {
    location: { label: 'web development for UK small businesses', href: '/web-development-uk' },
    service: { label: 'custom web development services', href: '/services/web-development' },
  },
  'ai-receptionist-privacy-hipaa-gdpr-questions': {
    location: { label: 'virtual receptionist for UK law firms and local businesses', href: '/ai-receptionist-law-firms-uk' },
    service: { label: 'AI receptionist for local businesses', href: '/ai-receptionist' },
  },
  'do-you-need-a-website-if-you-have-instagram': {
    location: { label: 'website development in Kuwait', href: '/web-development-kuwait' },
    service: { label: 'restaurant website design', href: '/industries/restaurant-websites' },
  },
  'ai-search-local-business-visibility': {
    location: { label: 'SEO services for UK small businesses', href: '/seo-services-uk' },
    service: { label: 'web development and technical SEO', href: '/services/web-development' },
  },
  'restaurant-website-that-books-reservations': {
    location: { label: 'website development in Kuwait', href: '/web-development-kuwait' },
    service: { label: 'restaurant website design', href: '/industries/restaurant-websites' },
  },
  'why-restaurants-need-professional-website-2026': {
    location: { label: 'web development for UK small businesses', href: '/web-development-uk' },
    service: { label: 'restaurant website design', href: '/industries/restaurant-websites' },
  },
  'ai-receptionist-for-hvac-companies': {
    location: { label: 'virtual receptionist for UK law firms and local businesses', href: '/ai-receptionist-law-firms-uk' },
    service: { label: 'AI receptionist for local businesses', href: '/ai-receptionist' },
  },
  'how-much-does-dentist-website-cost-uk-us': {
    location: { label: 'AI receptionist for UK dental clinics', href: '/ai-receptionist-dental-clinics-uk' },
    service: { label: 'dental website design with booking', href: '/industries/dentist-websites' },
  },
  'ai-receptionist-for-small-business-2026-guide': {
    location: { label: 'virtual receptionist for law firms in Kuwait', href: '/ai-receptionist-law-firms-kuwait' },
    service: { label: 'AI receptionist for small business', href: '/ai-receptionist' },
  },
  'ai-receptionist-for-clinics-medical-practices': {
    location: { label: 'AI receptionist for dental clinics in Kuwait', href: '/ai-receptionist-dental-clinics-kuwait' },
    service: { label: 'AI receptionist for clinics', href: '/ai-receptionist' },
  },
  'parker-electrical-solutions-seo-case-study': {
    location: { label: 'SEO services for UK small businesses', href: '/seo-services-uk' },
    service: { label: 'web development and technical SEO', href: '/services/web-development' },
  },
};

export function blogRelated(slug: string): BlogRelated {
  return BLOG_RELATED[slug] ?? DEFAULT_BLOG_RELATED;
}
