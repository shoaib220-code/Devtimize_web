import { Metadata } from 'next';
import Link from 'next/link';
import { ogImage } from '@/lib/og';
import { Testimonials } from '@/components/Testimonials';
import { PageIntro } from '@/components/seo/PageIntro';
import { ProseSection } from '@/components/seo/ProseSection';
import { canonicalUrl } from '@/lib/seo';

const TITLE = 'Client Testimonials — Devtimize Web & AI Development Reviews';
const DESCRIPTION =
  'Read what Devtimize clients say about working with us: on-time delivery, free updates and serious software. See the projects behind each review.';

export const metadata: Metadata = {
  title: { absolute: 'Client Testimonials | Devtimize Web & AI Reviews' },
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl('/testimonials') },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalUrl('/testimonials'),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('Client Testimonials', 'What our clients say'),
  },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageIntro kicker="Testimonials" h1={TITLE} trail={[{ name: 'Testimonials', path: '/testimonials' }]}>
        <p>
          These are words from clients we have built software for. We only publish feedback we have actually received, with the client&apos;s name and the project it relates to —
          no invented quotes and no anonymous five-star filler.
        </p>
      </PageIntro>
      <Testimonials />
      <ProseSection heading="What the feedback has in common" className="pb-24">
        <p>
          Across university portals, event apps and business automation, the same themes come up: projects delivered when promised, free updates after launch, and a developer who
          communicates clearly and cares whether the project succeeds, not just whether it ships.
        </p>
        <p>
          Reviews are one signal; the work itself is another. Browse the <Link href="/projects">full project portfolio</Link> to see what we built, read the{' '}
          <Link href="/blog/parker-electrical-solutions-seo-case-study">Parker Electrical Solutions SEO case study</Link> for a ranking result, or{' '}
          <Link href="/contact">tell us about your project</Link> and get a free quote within 24 hours.
        </p>
      </ProseSection>
    </>
  );
}
