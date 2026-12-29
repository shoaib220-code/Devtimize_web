import { MetadataRoute } from 'next';
import { services } from '@/lib/services-data';
import { projects } from '@/lib/projects-data';
import { trades, SERVICE_SLUGS } from '@/lib/trades';
import { HUB_LAST_UPDATED, TRADES_LAST_UPDATED } from '@/components/trades/AtAGlance';
import { blogPosts } from '@/lib/blog-data';
import { landingPages } from '@/lib/landing-pages-data';
import { canonicalUrl } from '@/lib/seo';
import { getIndustryPage } from '@/lib/industry-content';
import { getProjectContent } from '@/lib/project-content';
import { getProjectExtra } from '@/lib/project-extra';

const INDUSTRY_SLUGS = [
  'hvac-websites',
  'dentist-websites',
  'lawyer-websites',
  'medspa-websites',
  'roofing-websites',
  'plumber-websites',
  'restaurant-websites',
  'real-estate-websites',
];

/** Last content change (from git history) for pages whose data carries no date. Bump when a page's copy changes. */
const CONTENT_DATES: Record<string, string> = {
  '/': '2026-12-29',
  '/demo': '2026-12-16',
  '/projects': '2026-12-16',
  '/missed-call-cost-calculator': '2026-12-22',
  '/ai-receptionist': '2026-12-28',
  '/services': '2026-12-22',
  '/testimonials': '2026-12-07',
  '/about': '2026-12-16',
  '/contact': '2026-12-23',
  '/services/web-development': '2026-12-16',
  '/services/mobile-desktop': '2026-12-07',
  '/services/ai-automation': '2026-12-07',
  '/services/apis-integrations': '2026-12-02',
  '/services/cloud-devops': '2026-12-02',
  '/services/maintenance': '2026-12-02',
  '/projects/trading-bot': '2026-12-07',
  '/projects/chatbot-rag': '2026-12-07',
  '/projects/event-push-app': '2026-12-07',
  '/projects/restaurant-site': '2026-12-02',
  '/projects/ecommerce-platform': '2026-12-02',
  '/projects/emotion-detector': '2026-12-02',
  '/projects/vendor-portal': '2026-12-02',
  '/projects/inventory-billing': '2026-12-02',
  '/projects/pizza-mahal': '2026-12-02',
  '/projects/stay-strong-gym': '2026-12-02',
  '/projects/rising-star-of-islam': '2026-12-02',
  '/projects/handyman-alive-workshop': '2026-12-14',
  '/projects/handyman-sacramento-concept': '2026-12-14',
  '/industries/lawyer-websites': '2026-12-21',
  '/industries/medspa-websites': '2026-12-14',
  '/industries/roofing-websites': '2026-12-14',
  '/industries/plumber-websites': '2026-12-14',
  '/industries/real-estate-websites': '2026-12-14',
  '/ai-receptionist-dental-clinics-kuwait': '2026-12-02',
  '/ai-receptionist-real-estate-kuwait': '2026-12-02',
  '/ai-receptionist-dental-clinics-uk': '2026-12-02',
  '/web-development-kuwait': '2026-12-02',
  '/web-development-uk': '2026-12-02',
  '/ai-automation-services': '2026-12-21',
};

/** When the long-form project case studies (lib/project-extra.ts) were written. */
const CASE_STUDIES_DATE = '2026-12-16';

type Entry = MetadataRoute.Sitemap[number];

/**
 * lastModified is only set where the data holds a real date (blog posts: updated ?? date).
 * Everything else omits it: a build date or a made-up date on every URL is ignored by Google.
 * Pages come from the same data the routes use (projects-data, blog-data, services-data, landing-pages-data).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: Entry['changeFrequency']): Entry => ({
    url: canonicalUrl(path),
    priority,
    changeFrequency,
  });

  const staticPages: MetadataRoute.Sitemap = [
    page('/', 1.0, 'weekly'),
    page('/ai-receptionist', 0.9, 'weekly'),
    page('/demo', 0.7, 'monthly'),
    page('/services', 0.8, 'monthly'),
    page('/projects', 0.7, 'monthly'),
    page('/blog', 0.7, 'weekly'),
    page('/testimonials', 0.6, 'monthly'),
    page('/about', 0.6, 'monthly'),
    page('/contact', 0.8, 'monthly'),
    page('/missed-call-cost-calculator', 0.7, 'monthly'),
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: canonicalUrl(`/services/${service.slug}`),
    priority: 0.8,
    changeFrequency: 'monthly',
  }));

  const projectPages: MetadataRoute.Sitemap = projects
    .filter((project) => getProjectContent(project.slug)?.indexable !== false)
    .map((project) => ({
      url: canonicalUrl(`/projects/${project.slug}`),
      ...(getProjectExtra(project.slug) ? { lastModified: new Date(CASE_STUDIES_DATE) } : {}),
      priority: 0.6,
      changeFrequency: 'monthly',
    }));

  const industryPages: MetadataRoute.Sitemap = INDUSTRY_SLUGS.map((slug) => ({
    url: canonicalUrl(`/industries/${slug}`),
    ...(getIndustryPage(slug).updated ? { lastModified: new Date(getIndustryPage(slug).updated!) } : {}),
    priority: 0.7,
    changeFrequency: 'monthly',
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts
    .filter((post) => post.indexable !== false)
    .map((post) => ({
      url: canonicalUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.updated ?? post.date),
      priority: 0.7,
      changeFrequency: 'monthly',
    }));

  const landingPagesSitemap: MetadataRoute.Sitemap = landingPages.map((p) => ({
    url: canonicalUrl(`/${p.slug}`),
    ...(p.updated ? { lastModified: new Date(p.updated) } : {}),
    priority: 0.8,
    changeFrequency: 'monthly',
  }));

  // Hub, then each live trade: trade home plus its three service pages.
  const tradePaths = ['/home-service-marketing', ...trades.flatMap((t) => [`/${t.slug}`, ...SERVICE_SLUGS.map((s) => `/${t.slug}/${s}`)])];
  const tradeDates: Record<string, string | undefined> = { '/home-service-marketing': HUB_LAST_UPDATED };
  for (const t of trades) {
    tradeDates[`/${t.slug}`] = t.updated;
    for (const s of SERVICE_SLUGS) tradeDates[`/${t.slug}/${s}`] = t.services[s].updated ?? t.updated;
  }
  const tradePages: MetadataRoute.Sitemap = tradePaths.map((path) => ({
    url: canonicalUrl(path),
    lastModified: new Date(tradeDates[path] ?? TRADES_LAST_UPDATED),
    priority: path === '/home-service-marketing' ? 0.9 : 0.8,
    changeFrequency: 'monthly',
  }));

  // The blog index changes whenever its newest post does.
  const newestPost = blogPages.reduce((max, p) => (p.lastModified! > max ? (p.lastModified as Date) : max), new Date(0));

  return [...staticPages, ...tradePages, ...servicePages, ...projectPages, ...industryPages, ...blogPages, ...landingPagesSitemap].map((entry) => {
    if (entry.lastModified) return entry;
    const path = new URL(entry.url).pathname;
    if (path === '/blog') return { ...entry, lastModified: newestPost };
    return CONTENT_DATES[path] ? { ...entry, lastModified: new Date(CONTENT_DATES[path]) } : entry;
  });
}
