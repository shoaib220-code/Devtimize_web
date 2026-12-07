import type { NextConfig } from 'next';

/**
 * URL policy (keep in sync with lib/seo.ts):
 *  - canonical host:  https://www.devtimize.com
 *  - no trailing slash (Next.js 308-redirects /path/ -> /path)
 *
 * Redirect chain notes
 *  - apex -> www is ALSO configured in the Vercel dashboard (Project -> Settings
 *    -> Domains). Vercel applies a domain-level redirect BEFORE this app runs, so
 *    that setting must be a *308 Permanent* redirect. The rule below is the
 *    in-app safety net for when the apex domain is attached without a redirect.
 *  - A single hop is only possible when the apex redirect target already omits the
 *    trailing slash; see the rule below, which strips it in the same hop.
 */

/**
 * Legacy / removed URLs -> live replacements (single 308 hop each).
 * TODO(Shoaib): paste the 3 URLs that Search Console reports as "Not found (404)"
 * (Indexing -> Pages -> Not found) and add them here, e.g.
 *   { source: '/old-path', destination: '/services', permanent: true },
 */
const LEGACY_REDIRECTS: { source: string; destination: string; permanent: true }[] = [
  // /team had a single person after the co-founder left; the founder section lives on /about.
  { source: '/team', destination: '/about', permanent: true },
  // Off-topic posts retired in the Dec 2026 blog clean-up -> the closest live page (single 308 hop each).
  ...[
    ['hire-developer-from-pakistan', '/services/web-development'],
    ['hire-developer-pakistan-complete-vetting-guide', '/services/web-development'],
    ['best-tech-stack-saas-2025', '/services/web-development'],
    ['best-tech-stack-saas-2026', '/services/web-development'],
    ['flutter-vs-react-native-2026', '/services/mobile-desktop'],
    ['how-to-build-trading-bot-python', '/services/ai-automation'],
    ['rag-vs-fine-tuning-chatbots', '/services/ai-automation'],
    ['how-much-does-chatbot-cost', '/blog/how-much-does-an-ai-receptionist-cost'],
    ['canvas-lms-security-incident', '/blog'],
  ].map(([slug, destination]) => ({ source: `/blog/${slug}`, destination, permanent: true as const })),
  // GSC 404 #1: TODO(Shoaib)
  // GSC 404 #2: TODO(Shoaib)
  // GSC 404 #3: TODO(Shoaib)
];

const nextConfig: NextConfig = {
  serverExternalPackages: ['better-sqlite3'],
  // Explicit: the site is served WITHOUT trailing slashes. Never set this to true.
  trailingSlash: false,
  // API responses must never be indexed. /api/og is intentionally NOT blocked in robots.txt
  // so crawlers can still fetch social preview images; noindex is applied per response instead.
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  async redirects() {
    return [
      // apex -> www in one permanent hop, path preserved, trailing slash stripped.
      {
        source: '/:path*/',
        has: [{ type: 'host', value: 'devtimize.com' }],
        destination: 'https://www.devtimize.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'devtimize.com' }],
        destination: 'https://www.devtimize.com/:path*',
        permanent: true,
      },
      ...LEGACY_REDIRECTS,
    ];
  },
};

export default nextConfig;
