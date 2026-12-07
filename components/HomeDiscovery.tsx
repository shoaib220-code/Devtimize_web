import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { blogPosts } from '@/lib/blog-data';
import { KUWAIT_LINKS, UK_LINKS, EXTRA_SERVICE_LINKS } from '@/lib/related-links';

// Showcase posts for the homepage, newest first. Keep off-topic posts out of this list.
const FEATURED_POST_SLUGS = [
  'parker-electrical-solutions-seo-case-study',
  'ai-receptionist-for-small-business-2026-guide',
  'how-much-does-an-ai-receptionist-cost',
];

/** Server-rendered "Where we work" + "Latest articles" blocks: crawlable internal links from the homepage. */
export function HomeDiscovery() {
  const posts = FEATURED_POST_SLUGS.map((s) => blogPosts.find((p) => p.slug === s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  return (
    <>
      <section aria-labelledby="where-we-work" className="py-24 md:py-32 bg-bg-base">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <span className="font-mono text-[11px] text-acid-cyan tracking-[0.25em] uppercase block mb-4">Where we work</span>
          <h2 id="where-we-work" className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-6 max-w-3xl">
            Websites, SEO and AI receptionists for Kuwait and the UK
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mb-12 leading-relaxed">
            Our two focus markets. Each has dedicated pages for the services local businesses ask for most.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-bg-surface border border-bg-stroke rounded-3xl">
              <h3 className="font-display text-2xl font-bold text-text-primary mb-3">Kuwait</h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                Bilingual Arabic and English websites, local SEO and AI receptionists for businesses in Kuwait City, Salmiya, Hawalli, Farwaniya, Jahra and Ahmadi.
              </p>
              <ul className="space-y-3 text-sm">
                {KUWAIT_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-text-secondary hover:text-acid-cyan transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-8 bg-bg-surface border border-bg-stroke rounded-3xl">
              <h3 className="font-display text-2xl font-bold text-text-primary mb-3">United Kingdom</h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                Fast custom websites, technical SEO and AI call answering for UK small businesses, law firms and dental practices.
              </p>
              <ul className="space-y-3 text-sm">
                {UK_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-text-secondary hover:text-acid-cyan transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 mt-8 text-sm">
            {EXTRA_SERVICE_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-5 py-3 bg-bg-surface border border-bg-stroke rounded-xl text-text-secondary hover:text-acid-cyan hover:border-acid-cyan/50 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="latest-articles" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <span className="font-mono text-[11px] text-acid-cyan tracking-[0.25em] uppercase block mb-4">From the blog</span>
          <h2 id="latest-articles" className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-12">
            Latest articles
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <article key={post.slug} className="p-8 bg-bg-surface border border-bg-stroke rounded-3xl flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-wider text-acid-cyan mb-4">{post.category}</span>
                <h3 className="font-display text-xl font-bold text-text-primary mb-3">
                  <Link href={`/blog/${post.slug}`} className="hover:text-acid-cyan transition-colors">{post.title}</Link>
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-6 flex-1">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm text-acid-cyan hover:gap-3 transition-all">
                  Read article <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/blog" className="text-sm font-mono text-text-muted hover:text-acid-cyan transition-colors">View all articles →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
