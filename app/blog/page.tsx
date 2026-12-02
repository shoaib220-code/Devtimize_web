import { Metadata } from 'next';
import { ogImage } from '@/lib/og';
import { BlogPageContent } from '@/components/BlogPageContent';
import { canonicalUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Devtimize Blog — Web, SEO & AI Guides and Case Studies' },
  description:
    'Practical guides and case studies from Devtimize on SEO, web development, AI receptionists, chatbots, trading bots and hiring developers. Read the latest.',
  alternates: {
    canonical: canonicalUrl('/blog'),
  },
  openGraph: {
    title: { absolute: 'Devtimize Blog — Web, SEO & AI Guides and Case Studies' },
    description:
      'Practical guides and case studies from Devtimize on SEO, web development, AI receptionists, chatbots, trading bots and hiring developers. Read the latest.',
    url: canonicalUrl('/blog'),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('Dev Blog', 'Tips, Case Studies & Tutorials'),
  },
};

export default function BlogPage() {
  return <BlogPageContent />;
}
