import type { MetadataRoute } from 'next';

// Search and AI crawlers are named explicitly so the intent is unambiguous: every public page is open to them.
// /api/ (including the generated social images in /api/og) is closed to them: those URLs are not pages.
const BOTS = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Google-Extended'];

// Link-preview fetchers must still be able to load /api/og, or shared links lose their card image.
const SOCIAL_PREVIEW_BOTS = ['Twitterbot', 'facebookexternalhit', 'LinkedInBot', 'Slackbot', 'WhatsApp'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: '/api/' })),
      ...SOCIAL_PREVIEW_BOTS.map((userAgent) => ({ userAgent, allow: ['/', '/api/og'], disallow: '/api/' })),
      { userAgent: '*', allow: '/', disallow: '/api/' },
    ],
    sitemap: 'https://www.devtimize.com/sitemap.xml',
  };
}
