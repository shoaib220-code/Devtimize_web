import { Metadata } from 'next';
import { LandingPageContent } from '@/components/LandingPageContent';
import { JsonLd } from '@/components/JsonLd';
import { SEO_KUWAIT_LANGUAGES } from '@/lib/hreflang';
import { getLandingPage, buildLandingPageMetadata, buildLandingSchemas } from '@/lib/landing-page-metadata';

const page = getLandingPage('seo-services-kuwait');

const base = buildLandingPageMetadata(page);

// hreflang pair with the Arabic version; the Arabic page declares the same three.
export const metadata: Metadata = {
  ...base,
  alternates: { ...base.alternates, languages: SEO_KUWAIT_LANGUAGES },
};

export default function Page() {
  return (
    <>
      <JsonLd data={buildLandingSchemas(page)} />
      <LandingPageContent data={page} />
    </>
  );
}
