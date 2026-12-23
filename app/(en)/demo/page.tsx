import { Metadata } from 'next';
import Link from 'next/link';
import { ogImage } from '@/lib/og';
import { DemoContent } from '@/components/DemoContent';
import { ProseSection } from '@/components/seo/ProseSection';
import { FaqSection } from '@/components/seo/FaqSection';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { GlanceBox } from '@/components/seo/GlanceBox';
import { JsonLd } from '@/components/JsonLd';
import { canonicalUrl, faqSchema, breadcrumbSchema } from '@/lib/seo';

const UPDATED = '2026-12-16';

const TITLE = 'AI Receptionist Demo: Hear a Real Call Answered | Devtimize';
const DESCRIPTION =
  'Watch a demo of our AI receptionist answering a call, taking the caller’s details and booking an appointment, customised for your business.';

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
      <JsonLd data={[faqSchema(FAQS), breadcrumbSchema([{ name: 'AI Receptionist Demo', path: '/demo' }])]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-28">
        <Breadcrumbs trail={[{ name: 'AI Receptionist Demo', path: '/demo' }]} />
      </div>
      <DemoContent />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12">
        <GlanceBox
          updated={UPDATED}
          rows={[
            ['What it is', 'A recorded call answered by the Devtimize AI receptionist, set up as a law-firm receptionist'],
            ['What it does', 'Answers in a natural voice, asks what the caller needs, takes name, number, address and the problem, books appointments and flags urgent calls to the owner’s mobile'],
            ['Price', 'Typically $1,000 to $3,000 setup and $250 to $1,200 a month, depending on call volume and integrations'],
            ['Timeline', 'Set up within about 48 hours of agreeing the configuration'],
            ['How to start', 'Book a call on the contact page or on WhatsApp'],
          ]}
        />
      </div>
      <ProseSection heading="What the demo shows" className="pb-12">
        <p>
          The recording shows our AI receptionist handling a live inbound call from start to finish. As you watch, listen for five things that decide whether a missed call becomes a booked job:
        </p>
        <ol>
          <li><strong>It answers immediately</strong> in a natural voice and greets the caller as the business, so nobody reaches voicemail.</li>
          <li><strong>It finds out what the caller needs</strong> by asking simple, relevant questions rather than reading a menu of options.</li>
          <li><strong>It collects the details your team needs</strong> — name, phone number, address and the problem — so no one has to call back to ask again.</li>
          <li><strong>It books the appointment,</strong> so the caller leaves the call with a next step rather than a promise of a callback.</li>
          <li><strong>It flags what is urgent,</strong> so a call that cannot wait reaches the owner’s mobile instead of sitting in a queue.</li>
        </ol>
      </ProseSection>
      <ProseSection heading="How should you judge a demo like this?" className="pb-12">
        <p>
          A good demo is not a perfect call. It is a call where the receptionist handles the ordinary path well and does something sensible when it cannot. When you watch ours, or any other vendor's, check these points:
        </p>
        <ul>
          <li><strong>Does it sound like a person you would be happy to have answer your phone?</strong> Listen to the pace, the greeting and how it handles a pause.</li>
          <li><strong>Does it ask only what it needs?</strong> A receptionist that interrogates callers loses them.</li>
          <li><strong>What happens when the caller goes off-script?</strong> Ask any vendor to show you a call that did not go to plan.</li>
          <li><strong>How are urgent calls handled?</strong> The answer should be that the owner is told straight away.</li>
          <li><strong>Can you hear it in your own business context?</strong> A demo in another industry shows the voice, not your setup.</li>
        </ul>
        <p>
          That last point matters for this page. Our demo is a law-firm build. It shows the voice and the call flow. Yours is configured with your services, opening hours and escalation contacts, and you test it before callers do.
        </p>
      </ProseSection>
      <ProseSection heading="What does an AI receptionist cost?" className="pb-12">
        <p>
          Systems typically cost $1,000 to $3,000 to set up and $250 to $1,200 a month, depending on call volume, locations and integrations. You get a written quote before anything is built. For a full breakdown, read <Link href="/blog/how-much-does-an-ai-receptionist-cost">how much an AI receptionist costs</Link>, and use the <Link href="/missed-call-cost-calculator">missed-call cost calculator</Link> to estimate what your own missed calls are worth.
        </p>
      </ProseSection>
      <ProseSection heading="Who the AI receptionist is for" className="pb-12">
        <p>
          The demo is built around a law-firm scenario, but the same system works for any business where a missed call is a lost customer. We have dedicated pages for the most common cases:
        </p>
        <ul>
          <li><Link href="/ai-receptionist-law-firms-uk">Virtual receptionist for lawyers and law firms (UK)</Link> and <Link href="/ai-receptionist-law-firms-kuwait">law firms in Kuwait</Link></li>
          <li><Link href="/ai-receptionist-dental-clinics-uk">AI receptionist for UK dental clinics</Link> and <Link href="/ai-receptionist-dental-clinics-kuwait">dental clinics in Kuwait</Link></li>
          <li><Link href="/ai-receptionist-real-estate-kuwait">AI receptionist for real estate agencies in Kuwait</Link></li>
          <li>Home-service businesses — see the <Link href="/handyman/ai-receptionist">AI receptionist for handymen</Link> and the <Link href="/electrician/ai-receptionist">AI receptionist for electricians</Link>.</li>
          <li>Trades and local services — see the <Link href="/ai-receptionist">AI receptionist overview</Link>, including <Link href="/blog/ai-receptionist-for-hvac-companies">HVAC companies</Link> and <Link href="/blog/ai-receptionist-for-clinics-medical-practices">clinics</Link>.</li>
        </ul>
      </ProseSection>
      <FaqSection faqs={FAQS} heading="Demo FAQ" className="pb-24" />
    </>
  );
}
