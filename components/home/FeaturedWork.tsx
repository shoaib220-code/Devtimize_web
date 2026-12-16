import { RecentWork } from '@/components/seo/RecentWork';
import { projects } from '@/lib/projects-data';

const FEATURED = ['parker-electrical-solutions', 'electrical-instincts-harlow', 'rodriguez-hvac-remodeling', 'defence-cooling-centre'];

/** Four case studies for the kinds of business we serve. Plain server-rendered links, so crawlers find them. */
export function FeaturedWork() {
  const picked = FEATURED.map((s) => projects.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="container-x">
        <RecentWork
          heading="Recent work for trades and local businesses"
          note="Websites we built for electricians and HVAC businesses, each with the problem, what we built and why."
          projects={picked}
          bare
        />
        <p className="mt-8">
          <a href="/projects" className="font-semibold text-signal-deep underline underline-offset-4">See all projects</a>
        </p>
      </div>
    </section>
  );
}
