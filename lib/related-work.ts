import { projects, type Project } from '@/lib/projects-data';
import { blogPosts, type BlogPost } from '@/lib/blog-data';
import type { SiteLink } from '@/lib/related-links';

/**
 * Which projects belong together. Used for:
 *  - "Related projects" at the bottom of every project page (same group first)
 *  - "Recent work" on every industry and service page
 * Only real, shipped projects from lib/projects-data.ts are referenced; the groups are about
 * the kind of business, not about results.
 */

export interface ProjectGroup {
  id: string;
  label: string;
  slugs: string[];
  /** Industry page that matches this group, if one exists. */
  industry?: SiteLink;
  service: SiteLink;
}

const WEB: SiteLink = { label: 'Web development services', href: '/services/web-development' };
const AI: SiteLink = { label: 'AI & automation services', href: '/services/ai-automation' };
const APPS: SiteLink = { label: 'Mobile & desktop app development', href: '/services/mobile-desktop' };
const APIS: SiteLink = { label: 'APIs & integrations', href: '/services/apis-integrations' };

export const PROJECT_GROUPS: ProjectGroup[] = [
  {
    id: 'electricians',
    label: 'Electrician websites',
    slugs: ['parker-electrical-solutions', 'electrical-instincts-harlow', 'starlit-electrical-birmingham', 'fix-uk-electricians'],
    service: WEB,
  },
  {
    id: 'cooling-hvac',
    label: 'HVAC and cooling websites',
    slugs: ['rodriguez-hvac-remodeling', 'defence-cooling-centre', 'fatima-cooling-repairing'],
    industry: { label: 'HVAC website design', href: '/industries/hvac-websites' },
    service: WEB,
  },
  {
    id: 'restaurants',
    label: 'Restaurant and food websites',
    slugs: ['restaurant-site', 'farm-house-restaurant', 'shawarma-channel-lahore', 'craving-corner-cafe', 'pizza-mahal'],
    industry: { label: 'Restaurant website design', href: '/industries/restaurant-websites' },
    service: WEB,
  },
  {
    id: 'beauty-grooming',
    label: 'Salon and barber websites',
    slugs: ['dream-beauty-saloon', 'hector-the-barber', 'mbc-friseur-berlin'],
    industry: { label: 'Med spa and salon website design', href: '/industries/medspa-websites' },
    service: WEB,
  },
  {
    id: 'shops',
    label: 'Online shops',
    slugs: ['apna-laptop', 'ecommerce-platform', 'maha-fragrances'],
    service: WEB,
  },
  {
    id: 'fitness',
    label: 'Gym and fitness',
    slugs: ['gym-membership-portal', 'stay-strong-gym'],
    service: WEB,
  },
  {
    id: 'clinic-software',
    label: 'Clinic and business software',
    slugs: ['aneel-dental-clinic', 'inventory-billing', 'vendor-portal'],
    industry: { label: 'Dentist website design', href: '/industries/dentist-websites' },
    service: APPS,
  },
  {
    id: 'ai-tools',
    label: 'AI and automation',
    slugs: ['chatbot-rag', 'trading-bot', 'emotion-detector'],
    service: AI,
  },
  {
    id: 'apps',
    label: 'Mobile apps',
    slugs: ['event-push-app'],
    service: APPS,
  },
  {
    id: 'other-sites',
    label: 'Tourism, art and community sites',
    slugs: ['skardu-treks-tours', 'adil-art-studio', 'rising-star-of-islam'],
    service: WEB,
  },
];

const bySlug = new Map<string, Project>(projects.map((p) => [p.slug, p]));

export function getGroupForProject(slug: string): ProjectGroup | undefined {
  return PROJECT_GROUPS.find((g) => g.slugs.includes(slug));
}

/** 3 to 4 other projects: same group first, then same category, then anything else (stable order). */
export function relatedProjects(slug: string, count = 4): Project[] {
  const self = bySlug.get(slug);
  const picked: Project[] = [];
  const add = (p?: Project) => {
    if (p && p.slug !== slug && !picked.some((x) => x.slug === p.slug) && picked.length < count) picked.push(p);
  };
  getGroupForProject(slug)?.slugs.forEach((s) => add(bySlug.get(s)));
  if (self) projects.filter((p) => p.category === self.category).forEach(add);
  projects.forEach(add);
  return picked;
}

const pick = (slugs: string[]) => slugs.map((s) => bySlug.get(s)).filter((p): p is Project => Boolean(p));

/** Recent work shown on each industry page. Slugs are the /industries/<slug> segment. */
const INDUSTRY_WORK: Record<string, { note?: string; slugs: string[] }> = {
  'dentist-websites': {
    note: 'Our dental work so far is clinic software rather than a marketing site. Here it is, with related local-business websites.',
    slugs: ['aneel-dental-clinic', 'parker-electrical-solutions', 'electrical-instincts-harlow', 'dream-beauty-saloon'],
  },
  'hvac-websites': { slugs: ['defence-cooling-centre', 'fatima-cooling-repairing', 'rodriguez-hvac-remodeling', 'parker-electrical-solutions'] },
  'restaurant-websites': { slugs: ['restaurant-site', 'farm-house-restaurant', 'shawarma-channel-lahore', 'craving-corner-cafe'] },
  'medspa-websites': { slugs: ['dream-beauty-saloon', 'hector-the-barber', 'mbc-friseur-berlin', 'maha-fragrances'] },
  'plumber-websites': {
    note: 'Related websites we built for local trades businesses.',
    slugs: ['parker-electrical-solutions', 'electrical-instincts-harlow', 'defence-cooling-centre', 'fix-uk-electricians'],
  },
  'roofing-websites': {
    note: 'Related websites we built for local trades businesses.',
    slugs: ['parker-electrical-solutions', 'starlit-electrical-birmingham', 'rodriguez-hvac-remodeling', 'fix-uk-electricians'],
  },
  'lawyer-websites': {
    note: 'We have not published a law-firm website yet. These are related builds for professional, enquiry-driven local businesses.',
    slugs: ['parker-electrical-solutions', 'electrical-instincts-harlow', 'aneel-dental-clinic'],
  },
  'real-estate-websites': {
    note: 'We have not published a real-estate website yet. These are related builds with catalogues, enquiries or bookings.',
    slugs: ['ecommerce-platform', 'skardu-treks-tours', 'apna-laptop'],
  },
};

/** Recent work shown on each service page. Slugs are the /services/<slug> segment. */
const SERVICE_WORK: Record<string, string[]> = {
  'web-development': [
    'parker-electrical-solutions', 'electrical-instincts-harlow', 'defence-cooling-centre', 'restaurant-site',
    'adil-art-studio', 'apna-laptop', 'craving-corner-cafe', 'farm-house-restaurant', 'shawarma-channel-lahore',
    'gym-membership-portal', 'maha-fragrances', 'skardu-treks-tours',
  ],
  'mobile-desktop': ['aneel-dental-clinic', 'inventory-billing', 'event-push-app', 'emotion-detector'],
  'ai-automation': [
    'chatbot-rag', 'trading-bot', 'emotion-detector', 'adil-art-studio', 'apna-laptop', 'skardu-treks-tours',
    'dream-beauty-saloon', 'hector-the-barber', 'mbc-friseur-berlin', 'fatima-cooling-repairing', 'defence-cooling-centre',
  ],
  'apis-integrations': ['vendor-portal', 'inventory-billing', 'ecommerce-platform', 'trading-bot', 'gym-membership-portal', 'parker-electrical-solutions'],
  'cloud-devops': ['vendor-portal', 'ecommerce-platform', 'chatbot-rag'],
  maintenance: ['parker-electrical-solutions', 'defence-cooling-centre', 'electrical-instincts-harlow'],
};

export function industryWork(slug: string): { note?: string; projects: Project[] } {
  const entry = INDUSTRY_WORK[slug];
  return { note: entry?.note, projects: pick(entry?.slugs ?? ['parker-electrical-solutions', 'defence-cooling-centre', 'restaurant-site']) };
}

export function serviceWork(slug: string): Project[] {
  return pick(SERVICE_WORK[slug] ?? ['parker-electrical-solutions', 'defence-cooling-centre', 'restaurant-site']);
}

const OFF_TOPIC_POSTS = new Set<string>();
const words = (t: string) => new Set(t.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3));

/** 3 related posts: same category first, then title-word overlap, then newest. Never itself or off-topic posts. */
export function relatedPosts(slug: string, count = 3): BlogPost[] {
  const self = blogPosts.find((p) => p.slug === slug);
  if (!self) return [];
  const selfWords = words(self.title);
  const score = (p: BlogPost) =>
    (p.category === self.category ? 100 : 0) + [...words(p.title)].filter((w) => selfWords.has(w)).length * 10;
  return blogPosts
    .filter((p) => p.slug !== slug && p.indexable !== false && !OFF_TOPIC_POSTS.has(p.slug))
    .map((p, i) => ({ p, s: score(p), i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, count)
    .map((x) => x.p);
}
