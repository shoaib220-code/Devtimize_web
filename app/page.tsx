import { Metadata } from 'next';
import { ogImage } from '@/lib/og';
import { homeFaqs } from '@/lib/home-faq';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Services } from '@/components/Services';
import { Stats } from '@/components/Stats';
import { Projects } from '@/components/Projects';
import { Team } from '@/components/Team';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { canonicalUrl, faqSchema, professionalServiceSchema, websiteSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { HomeDiscovery } from '@/components/HomeDiscovery';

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
      <Marquee />
      <Services />
      <Stats />
      <Projects />
      <HomeDiscovery />
      <Team />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
