import { Metadata } from 'next';
import { ogImage } from '@/lib/og';
import { homeFaqs } from '@/lib/home-faq';
import { JsonLd } from '@/components/JsonLd';
import { canonicalUrl, faqSchema, professionalServiceSchema, websiteSchema } from '@/lib/seo';
import { Hero } from '@/components/home/Hero';
import { Exploded } from '@/components/home/Exploded';
import { BeforeAfter } from '@/components/home/BeforeAfter';
import { Spiral } from '@/components/home/Spiral';
import { Accordion } from '@/components/home/Accordion';
import { Receptionist } from '@/components/home/Receptionist';
import { ParticlePortrait } from '@/components/home/ParticlePortrait';
import { DitherExplosion } from '@/components/home/DitherExplosion';
import { Markets } from '@/components/home/Markets';
import { Reviews } from '@/components/home/Reviews';
import { Faq } from '@/components/home/Faq';
import { Parallax3D } from '@/components/home/Parallax3D';

export const metadata: Metadata = {
  title: { absolute: 'Devtimize — Web Development, SEO & AI Receptionist Agency' },
  description:
    'Devtimize builds fast websites, runs SEO and sets up AI receptionists for businesses in Kuwait and the UK. Custom code, clear pricing. Free quote in 24 hours.',
  alternates: {
    canonical: canonicalUrl('/'),
  },
  openGraph: {
    title: { absolute: 'Devtimize — Web Development, SEO & AI Receptionist Agency' },
    description:
      'Devtimize builds fast websites, runs SEO and sets up AI receptionists for businesses in Kuwait and the UK. Custom code, clear pricing. Free quote in 24 hours.',
    url: canonicalUrl('/'),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('Web · Mobile · Desktop · AI Development Studio'),
  },
  twitter: {
    card: 'summary_large_image',
    title: { absolute: 'Devtimize — Web Development, SEO & AI Receptionist Agency' },
    description:
      'Devtimize builds fast websites, runs SEO and sets up AI receptionists for businesses in Kuwait and the UK. Custom code, clear pricing. Free quote in 24 hours.',
    images: ogImage('Web · Mobile · Desktop · AI Development Studio'),
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={[websiteSchema(), professionalServiceSchema(), faqSchema(homeFaqs)]} />
      <Hero />
      <Exploded />
      <BeforeAfter />
      <Spiral />
      <Accordion />
      <Receptionist />
      <ParticlePortrait />
      <DitherExplosion />
      <Markets />
      <Reviews />
      <Faq items={homeFaqs} />
      <Parallax3D />
    </>
  );
}
