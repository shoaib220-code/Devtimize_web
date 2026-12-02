import { Metadata } from 'next';
import Link from 'next/link';
import { ogImage } from '@/lib/og';
import { DemoContent } from '@/components/DemoContent';
import { ProseSection } from '@/components/seo/ProseSection';
import { FaqSection } from '@/components/seo/FaqSection';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { canonicalUrl } from '@/lib/seo';

const TITLE = 'AI Receptionist Demo: Hear a Real Call Answered | Devtimize';
const DESCRIPTION =
  'Watch a demo of our AI receptionist answering a call, qualifying the caller and booking an appointment into the calendar — customised for your business.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl('/demo') },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalUrl('/demo'),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('AI Receptionist Demo', 'Watch a real call answered'),
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ogImage('AI Receptionist Demo', 'Watch a real call answered') },
};

const FAQS = [
  {
    q: 'Is the demo a real call?',
    a: 'Yes — it is a recorded call handled by our AI receptionist, without editing or a script. The demo is configured as a law-firm receptionist; yours would be configured around your own business, services and calendar.',
  },
  {
    q: 'Can the receptionist be customised for my business?',
    a: 'Yes. Before it goes live we set it up with your services, opening hours, booking rules, escalation contacts and tone, and you test it before callers do.',
  },
  {
    q: 'How long does setup take?',
    a: 'Systems are typically live within about 48 hours of agreeing the configuration.',
  },
  {
    q: 'Does it work in Arabic as well as English?',
    a: 'Yes — it handles Arabic-speaking and English-speaking callers, which is important for businesses in Kuwait.',
  },
  {
    q: 'What does it cost?',
    a: 'Systems typically range from $1,000–$3,000 setup and $250–$1,200 per month depending on call volume, locations and integrations. Book a call for an exact quote.',
  },
];

export default function DemoPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-28">
        <Breadcrumbs trail={[{ name: 'AI Receptionist Demo', path: '/demo' }]} />
      </div>
      <DemoContent />
      <ProseSection heading="What the demo shows" className="pb-12">
        {/* TODO(Shoaib): add a short transcript of the demo call here once you have approved the wording. */}
        <p>
          The recording shows our AI receptionist handling a live inbound call from start to finish. As you watch, listen for five things that decide whether a missed call becomes a booked job:
        </p>
        <ol>
          <li><strong>It answers immediately</strong> in a natural voice and greets the caller as the business, so nobody reaches voicemail.</li>
          <li><strong>It finds out what the caller needs</strong> by asking simple, relevant questions rather than reading a menu of options.</li>
          <li><strong>It collects the details your team needs</strong> — name, contact details and the reason for the call — so no one has to call back to ask again.</li>
          <li><strong>It books directly into the calendar,</strong> offering real available slots rather than just taking a message.</li>
          <li><strong>It confirms and hands over,</strong> sending a confirmation and giving your team a transcript and summary.</li>
        </ol>
      </ProseSection>
      <ProseSection heading="Who the AI receptionist is for" className="pb-12">
        <p>
          The demo is built around a law-firm scenario, but the same system works for any business where a missed call is a lost customer. We have dedicated pages for the most common cases:
        </p>
        <ul>
          <li><Link href="/ai-receptionist-law-firms-uk">Virtual receptionist for lawyers and law firms (UK)</Link> and <Link href="/ai-receptionist-law-firms-kuwait">law firms in Kuwait</Link></li>
          <li><Link href="/ai-receptionist-dental-clinics-uk">AI receptionist for UK dental clinics</Link> and <Link href="/ai-receptionist-dental-clinics-kuwait">dental clinics in Kuwait</Link></li>
          <li><Link href="/ai-receptionist-real-estate-kuwait">AI receptionist for real estate agencies in Kuwait</Link></li>
          <li>Trades and local services — see the <Link href="/ai-receptionist">AI receptionist overview</Link>, including <Link href="/blog/ai-receptionist-for-hvac-companies">HVAC companies</Link> and <Link href="/blog/ai-receptionist-for-clinics-medical-practices">clinics</Link>.</li>
        </ul>
      </ProseSection>
      <FaqSection faqs={FAQS} heading="Demo FAQ" className="pb-24" />
    </>
  );
}
