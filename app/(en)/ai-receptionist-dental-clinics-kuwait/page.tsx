import { Metadata } from 'next';
import { LandingPageContent } from '@/components/LandingPageContent';
import { JsonLd } from '@/components/JsonLd';
import { getLandingPage, buildLandingPageMetadata, buildLandingSchemas } from '@/lib/landing-page-metadata';

const page = getLandingPage('ai-receptionist-dental-clinics-kuwait');

export const metadata: Metadata = buildLandingPageMetadata(page);

export default function Page() {
  return (
    <>
      <JsonLd data={buildLandingSchemas(page)} />
      <LandingPageContent data={page} />
    </>
  );
}
