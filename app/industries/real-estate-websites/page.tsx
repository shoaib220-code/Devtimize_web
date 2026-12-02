import { Metadata } from 'next';
import { ogImage } from '@/lib/og';
import { IndustryContent } from '@/components/industries/IndustryContent';
import { JsonLd } from '@/components/JsonLd';
import { getIndustryPage } from '@/lib/industry-content';
import { canonicalUrl, serviceSchema } from '@/lib/seo';

const page = getIndustryPage('real-estate-websites');
const path = `/industries/${page.slug}`;

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.metaDescription,
  alternates: { canonical: canonicalUrl(path) },
  openGraph: {
    title: page.metaTitle,
    description: page.metaDescription,
    url: canonicalUrl(path),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage(page.ogTitle, page.ogSubtitle),
  },
  twitter: {
    card: 'summary_large_image',
    title: page.metaTitle,
    description: page.metaDescription,
    images: ogImage(page.ogTitle, page.ogSubtitle),
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: page.h1,
          serviceType: page.breadcrumbLabel,
          description: page.metaDescription,
          path,
          areaServed: ['United Kingdom', 'Kuwait', 'United States'],
        })}
      />
      <IndustryContent page={page} />
    </>
  );
}
