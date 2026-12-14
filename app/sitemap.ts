import { MetadataRoute } from 'next';
import { services } from '@/lib/services-data';
import { projects } from '@/lib/projects-data';
import { trades, SERVICE_SLUGS } from '@/lib/trades';
import { blogPosts } from '@/lib/blog-data';
import { landingPages } from '@/lib/landing-pages-data';
import { canonicalUrl } from '@/lib/seo';
import { getProjectContent } from '@/lib/project-content';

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
      priority: 0.6,
      changeFrequency: 'monthly',
    }));

  const industryPages: MetadataRoute.Sitemap = INDUSTRY_SLUGS.map((slug) => ({
    url: canonicalUrl(`/industries/${slug}`),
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
    priority: 0.8,
    changeFrequency: 'monthly',
  }));

  // Hub, then each live trade: trade home plus its three service pages.
  const tradePaths = ['/home-service-marketing', ...trades.flatMap((t) => [`/${t.slug}`, ...SERVICE_SLUGS.map((s) => `/${t.slug}/${s}`)])];
  const tradePages: MetadataRoute.Sitemap = tradePaths.map((path) => ({
    url: canonicalUrl(path),
    priority: path === '/home-service-marketing' ? 0.9 : 0.8,
    changeFrequency: 'monthly',
  }));

  return [...staticPages, ...tradePages, ...servicePages, ...projectPages, ...industryPages, ...blogPages, ...landingPagesSitemap];
}
