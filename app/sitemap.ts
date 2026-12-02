import { MetadataRoute } from 'next';
import { services } from '@/lib/services-data';
import { projects } from '@/lib/projects-data';
import { blogPosts } from '@/lib/blog-data';
import { landingPages } from '@/lib/landing-pages-data';
import { canonicalUrl } from '@/lib/seo';
import { CONTENT_UPDATED } from '@/lib/content-dates';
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
 * lastModified comes from real content dates (lib/content-dates.ts and each
 * blog post's date/updated) — never `new Date()`, which would tell Google every
 * page changed on every deploy.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: Entry['changeFrequency'], key: keyof typeof CONTENT_UPDATED): Entry => ({
    url: canonicalUrl(path),
    lastModified: new Date(CONTENT_UPDATED[key]),
    priority,
    changeFrequency,
  });

  const staticPages: MetadataRoute.Sitemap = [
    page('/', 1.0, 'weekly', 'home'),
    page('/ai-receptionist', 0.9, 'weekly', 'aiReceptionist'),
    page('/demo', 0.7, 'monthly', 'demo'),
    page('/services', 0.8, 'monthly', 'services'),
    page('/projects', 0.7, 'monthly', 'projects'),
    page('/blog', 0.7, 'weekly', 'blog'),
    page('/testimonials', 0.6, 'monthly', 'testimonials'),
    page('/about', 0.6, 'monthly', 'about'),
    page('/contact', 0.8, 'monthly', 'contact'),
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: canonicalUrl(`/services/${service.slug}`),
    lastModified: new Date(CONTENT_UPDATED.services),
    priority: 0.8,
    changeFrequency: 'monthly',
  }));

  const projectPages: MetadataRoute.Sitemap = projects
    .filter((project) => getProjectContent(project.slug)?.indexable !== false)
    .map((project) => ({
      url: canonicalUrl(`/projects/${project.slug}`),
      lastModified: new Date(CONTENT_UPDATED.projects),
      priority: 0.6,
      changeFrequency: 'monthly',
    }));

  const industryPages: MetadataRoute.Sitemap = INDUSTRY_SLUGS.map((slug) => ({
    url: canonicalUrl(`/industries/${slug}`),
    lastModified: new Date(CONTENT_UPDATED.industries),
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
    lastModified: new Date(CONTENT_UPDATED.landing),
    priority: 0.8,
    changeFrequency: 'monthly',
  }));

  return [...staticPages, ...servicePages, ...projectPages, ...industryPages, ...blogPages, ...landingPagesSitemap];
}
