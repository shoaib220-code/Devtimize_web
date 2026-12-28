import type { MetadataRoute } from 'next';

// Search and AI crawlers are named explicitly so the intent is unambiguous: every public page is open to them.
// /api/ is closed, except /api/og: pages reference those images in their social tags and JSON-LD.
const BOTS = [
  'Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Google-Extended',
  // Link-preview fetchers
  'Twitterbot', 'facebookexternalhit', 'LinkedInBot', 'Slackbot', 'WhatsApp',
  '*',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: BOTS.map((userAgent) => ({ userAgent, allow: ['/', '/api/og'], disallow: '/api/' })),
    sitemap: 'https://www.devtimize.com/sitemap.xml',
  };
}
