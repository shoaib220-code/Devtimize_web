import { Metadata } from 'next';
import Link from 'next/link';
import { ogImage } from '@/lib/og';
import { AboutContent } from '@/components/AboutContent';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { ProseSection } from '@/components/seo/ProseSection';
import { canonicalUrl } from '@/lib/seo';

const DESCRIPTION =
  'Devtimize is a founder-led web development, SEO and AI automation studio in Pakistan serving Kuwait and UK businesses. Meet Shoaib Liaqat and see how we work.';

export const metadata: Metadata = {
  title: { absolute: 'About Devtimize — Founder-Led Web, SEO & AI Studio' },
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl('/about') },
  openGraph: {
    title: 'About Devtimize — Founder-Led Web, SEO & AI Studio',
    description: DESCRIPTION,
    url: canonicalUrl('/about'),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('About Devtimize', 'Founder-led web, SEO & AI studio'),
  },
};

export default function About() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-28">
        <Breadcrumbs trail={[{ name: 'About', path: '/about' }]} />
      </div>
      <AboutContent />
      <ProseSection heading="The founder story" className="pb-12">
        <p>
          Devtimize started in 2024 when Shoaib Liaqat, a computer science graduate of Baba Guru Nanak University, began building software for clients from Nankana Sahib, Pakistan. The
          first projects were university portals, event apps and small-business websites. Over two years of shipping that work, the focus sharpened: websites that actually rank,
          automation that removes repetitive work, and AI receptionists that make sure no customer call goes unanswered.
        </p>
        <p>
          The studio is deliberately small. When you hire Devtimize you deal with the person who designs, builds and supports your project — not an account manager relaying messages
          to a team you never meet. That is why we can move quickly and why we are honest about what we will and will not take on.
        </p>
      </ProseSection>
      <ProseSection heading="Who we work with" className="pb-12">
        <p>
          Our two focus markets are <strong>Kuwait</strong> and the <strong>United Kingdom</strong>. We also work with clients in the US, Canada, Europe and Australia. Typical clients
          are local and professional-service businesses — dental clinics, law firms, real estate agencies, electricians, restaurants and clinics — plus startups that need a
          product built properly the first time.
        </p>
        <ul>
          <li><Link href="/web-development-kuwait">Website development in Kuwait</Link> and <Link href="/web-development-uk">web development for UK small businesses</Link></li>
          <li><Link href="/seo-services-kuwait">SEO services in Kuwait</Link> and <Link href="/seo-services-uk">SEO services for UK small businesses</Link></li>
          <li><Link href="/ai-receptionist">AI receptionist</Link> for law firms, dental clinics and real estate agencies</li>
        </ul>
      </ProseSection>
      <ProseSection heading="How we work" className="pb-12">
        <ol>
          <li><strong>A free first conversation.</strong> We ask what you are trying to achieve and what is getting in the way, then tell you honestly whether we are the right fit.</li>
          <li><strong>A fixed scope and a price range.</strong> You know what is included and roughly what it costs before any work starts. See our <Link href="/services">services</Link> for ranges.</li>
          <li><strong>Build in the open.</strong> You see working progress, not a big reveal at the end, and you can change direction early.</li>
          <li><strong>Launch, measure, support.</strong> We launch, check that Google can crawl and index the result, and stay available for updates under a monthly <Link href="/services/maintenance">maintenance plan</Link> if you want one.</li>
        </ol>
      </ProseSection>
      <ProseSection heading="What we build with" className="pb-12">
        <p>
          Next.js and React for fast, search-friendly websites; Flutter for mobile apps; Python, Flask, Laravel and .NET for back ends and portals; and large-language-model APIs for chatbots and voice agents. Everything is deployed on modern hosting such as Vercel and AWS, with
          technical SEO — sitemaps, structured data, canonical URLs and Core Web Vitals — built in from day one.
        </p>
      </ProseSection>
      <ProseSection heading="Proof, not promises" className="pb-24">
        <p>
          We would rather show results than adjectives. Read how we took Parker Electrical Solutions from invisible to page 1 in the{' '}
          <Link href="/blog/parker-electrical-solutions-seo-case-study">full SEO case study</Link>, browse the <Link href="/projects">projects we have delivered</Link>, or read
          what <Link href="/testimonials">clients say about working with us</Link>. When you are ready, <Link href="/contact">get in touch</Link> and we will reply within 24 hours.
        </p>
      </ProseSection>
    </>
  );
}
