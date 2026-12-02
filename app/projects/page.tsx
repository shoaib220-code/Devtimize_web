import { Metadata } from 'next';
import { ogImage } from '@/lib/og';
import { ProjectsPageContent } from '@/components/ProjectsPageContent';
import { canonicalUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Our Projects — Websites, Apps & AI Case Studies | Devtimize' },
  description:
    'Browse Devtimize case studies: websites for trades, restaurants and clinics, mobile and desktop apps, AI chatbots and trading bots. See what we build and how.',
  alternates: {
    canonical: canonicalUrl('/projects'),
  },
  openGraph: {
    title: { absolute: 'Our Projects — Websites, Apps & AI Case Studies | Devtimize' },
    description:
      'Browse Devtimize case studies: websites for trades, restaurants and clinics, mobile and desktop apps, AI chatbots and trading bots. See what we build and how.',
    url: canonicalUrl('/projects'),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('Our Projects', 'Portfolio of Digital Excellence'),
  },
};

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
