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
import { FeaturedWork } from '@/components/home/FeaturedWork';
import { ParticlePortrait } from '@/components/home/ParticlePortrait';
import { DitherExplosion } from '@/components/home/DitherExplosion';
import { Markets } from '@/components/home/Markets';
import { Reviews } from '@/components/home/Reviews';
import { Faq } from '@/components/home/Faq';
import { Parallax3D } from '@/components/home/Parallax3D';

export const metadata: Metadata = {
  title: { absolute: 'Devtimize | Websites & AI Receptionists for Home Services' },
  description:
    'Websites, Google Business Profile and local SEO, plus an AI receptionist, for US handymen, electricians and other home-service businesses. Growth Package from $1,500.',
  alternates: {
    canonical: canonicalUrl('/'),
  },
  openGraph: {
    title: { absolute: 'Devtimize | Websites & AI Receptionists for Home Services' },
    description:
      'Websites, Google Business Profile and local SEO, plus an AI receptionist, for US handymen, electricians and other home-service businesses. Growth Package from $1,500.',
    url: canonicalUrl('/'),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('Websites · Google · AI Receptionists for Home Services'),
  },
  twitter: {
    card: 'summary_large_image',
    title: { absolute: 'Devtimize | Websites & AI Receptionists for Home Services' },
    description:
      'Websites, Google Business Profile and local SEO, plus an AI receptionist, for US handymen, electricians and other home-service businesses. Growth Package from $1,500.',
    images: ogImage('Websites · Google · AI Receptionists for Home Services'),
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
      <FeaturedWork />
      <ParticlePortrait />
      <DitherExplosion />
      <Markets />
      <Reviews />
      <Faq items={homeFaqs} />
      <Parallax3D />
    </>
  );
}
