import type { Metadata } from 'next';
import Link from 'next/link';
import { ogImage } from '@/lib/og';
import { articleSchema, breadcrumbSchema, canonicalUrl } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { PageIntro } from '@/components/seo/PageIntro';
import { GlanceBox } from '@/components/seo/GlanceBox';
import { Section } from '@/components/seo/Sections';
import { FaqSection } from '@/components/seo/FaqSection';
import { MissedCallCalculator } from '@/components/MissedCallCalculator';

const PATH = '/missed-call-cost-calculator';
const TITLE = 'Missed Call Cost Calculator for Contractors, HVAC & Plumbers';
const H1 = 'Missed Call Cost Calculator for Local Service Businesses';
const DESCRIPTION =
  'Free missed call cost calculator: enter your missed calls and average job value to see what unanswered calls cost each month, plus the formula behind it.';
const UPDATED = '2026-12-16';
const PUBLISHED = '2026-12-16';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalUrl(PATH),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'article',
    images: ogImage('Missed Call Cost Calculator', 'What unanswered calls cost your business'),
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ogImage('Missed Call Cost Calculator', 'What unanswered calls cost your business') },
};

const FAQS = [
  { q: 'How do I calculate the cost of missed calls?', a: 'Multiply your missed calls per month by the share that would have booked, then by the value of a customer. For example, 15 missed calls × 40% × $350 = $2,100 a month. The calculator above does this for you.' },
  { q: 'What share of missed calls would have become customers?', a: 'For new-enquiry calls it is often between a quarter and a half, but it varies by business. If you know your booking rate on answered calls, use that number instead of a guess.' },
  { q: 'How do I find out how many calls I miss?', a: 'Check your phone provider’s call log or your phone’s missed-call list for a typical week, count the calls that went to voicemail or rang out, and multiply by four for a month.' },
  { q: 'Do missed calls cost more than the first job?', a: 'Often yes. A caller who reaches voicemail usually rings the next business, so you also lose repeat work and referrals that customer would have brought.' },
  { q: 'How can I stop missing calls?', a: 'Common fixes are call forwarding, a human answering service or an AI receptionist that answers every call and books appointments. An AI receptionist from Devtimize typically costs $1,000 to $3,000 setup and $250 to $1,200 a month.' },
  { q: 'Are the example numbers real results?', a: 'No. Defaults in the calculator and the worked examples are illustrative figures to show the method, not benchmarks or client results. Replace them with your own numbers.' },
];

const SECTIONS = [
  {
    heading: 'What is the formula for the cost of missed calls?',
    paragraphs: [
      'Monthly cost of missed calls = missed calls × the share that would have booked × the value of a customer. Each part is something you can estimate from your own records.',
    ],
    bullets: [
      '**Missed calls:** count calls that went to voicemail or rang out in a typical week, then multiply by four.',
      '**Share that would have booked:** for new-enquiry calls this is often between a quarter and a half. Use your own booking rate on answered calls if you know it.',
      '**Value of a customer:** the average first job or appointment, or the lifetime value if people come back.',
    ],
  },
  {
    heading: 'What does a missed call cost in practice?',
    paragraphs: [
      'The cost depends on your trade and how many calls you miss, so use the calculator with your own numbers. As an illustration of the method, an electrician who misses 15 calls a month, where 40% would have booked and the average job is worth $350, loses about $2,100 a month. A handyman who misses 20 calls where 35% would have booked at $150 a job loses about $1,050.',
      'These are illustrative figures, not benchmarks or client results. They show how quickly a few missed calls a week add up.',
    ],
  },
  {
    heading: 'Why is the real cost usually higher than the calculator shows?',
    paragraphs: [
      'A caller who reaches voicemail rarely leaves a message. They ring the next business in the search results. You lose the job, you lose the future jobs from that customer, and you never see the loss because nothing appears in your records.',
      'The calculator counts only the first job, so treat the result as a floor, not a ceiling.',
    ],
  },
  {
    heading: 'How can you stop missing calls?',
    paragraphs: [
      'There are three common routes. Voicemail is free but most callers hang up. A human answering service takes messages for a monthly fee plus per-call or per-minute charges that vary by provider. An AI receptionist answers every call in a natural voice, asks about the job, books an appointment and flags urgent calls to your mobile.',
      'Devtimize builds the third kind. It typically costs $1,000 to $3,000 to set up and $250 to $1,200 a month, depending on call volume and what it connects to. See how it works for a [handyman business](/handyman/ai-receptionist) and for [electricians](/electrician/ai-receptionist), or read the full [AI receptionist page](/ai-receptionist).',
    ],
  },
  {
    heading: 'Where can you read more about the cost of missed calls?',
    paragraphs: [
      'Our guide to [how much revenue a missed call costs](/blog/how-much-revenue-does-a-missed-call-cost) walks through the formula with worked examples for a dental practice, an electrician and a salon. For the wider picture on getting found as well as answered, see our [home service marketing overview](/home-service-marketing).',
    ],
  },
];

export default function MissedCallCalculatorPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema({ title: H1, description: DESCRIPTION, path: PATH, datePublished: PUBLISHED, dateModified: UPDATED, authorName: 'Shoaib Liaqat' }),
          breadcrumbSchema([{ name: 'Missed call cost calculator', path: PATH }]),
        ]}
      />
      <PageIntro kicker="Free calculator" h1={H1} trail={[{ name: 'Missed call cost calculator', path: PATH }]}>
        <p>
          A missed call costs you the number of missed calls × the share that would have booked × the value of a customer. For example, 15 missed calls a month, where 40% would have booked a $350 job, cost about $2,100 a month. Enter your own numbers below.
        </p>
      </PageIntro>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-16 pb-24">
        <GlanceBox
          updated={UPDATED}
          rows={[
            ['Who it is for', 'Owners of local service businesses (trades, clinics, salons) who miss calls while working'],
            ['What it does', 'Estimates the monthly revenue lost to unanswered calls from your missed calls, booking rate and job value'],
            ['Price', 'The calculator is free. An AI receptionist is typically $1,000 to $3,000 setup and $250 to $1,200 a month'],
            ['Timeline', 'Instant. An AI receptionist is set up within 48 hours of agreeing the scope'],
            ['How to start', 'Use the calculator below, then talk to us on the contact page or WhatsApp'],
          ]}
        />

        <div className="mb-20 max-w-4xl">
          <MissedCallCalculator />
        </div>

        {SECTIONS.map((s) => (
          <Section key={s.heading} section={s} />
        ))}

        <FaqSection faqs={FAQS} heading="Missed call cost FAQ" className="px-0 sm:px-0 md:px-0 mx-0 mb-20" />

        <div className="rounded-3xl bg-grad-brand p-10 text-center md:p-12">
          <h2 className="font-display mb-5 text-3xl font-bold text-white md:text-4xl">Stop paying for calls you never answered</h2>
          <p className="mx-auto mb-8 max-w-2xl text-white/80">Hear the live demo, then tell us your call volume and we will quote a setup that fits.</p>
          <Link href="/demo" className="inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-ink">Hear the live demo</Link>
        </div>
      </div>
    </>
  );
}
