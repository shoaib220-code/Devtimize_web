import { Metadata } from 'next';
import Link from 'next/link';
import { ogImage } from '@/lib/og';
import { Contact } from '@/components/Contact';
import { PageIntro } from '@/components/seo/PageIntro';
import { ProseSection } from '@/components/seo/ProseSection';
import { FaqSection } from '@/components/seo/FaqSection';
import { canonicalUrl } from '@/lib/seo';

const TITLE = 'Contact Devtimize — Web Development & AI Receptionist Agency';
const DESCRIPTION =
  'Contact Devtimize for web development, SEO and AI receptionist projects in Kuwait and the UK. Reply within 24 hours by email or WhatsApp. Free quote.';

export const metadata: Metadata = {
  title: { absolute: 'Contact Devtimize | Web, SEO & AI Receptionist Quote' },
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl('/contact') },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalUrl('/contact'),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('Contact Devtimize', 'Web · SEO · AI Receptionist'),
  },
};

const FAQS = [
  {
    q: 'How fast will you reply?',
    a: 'We reply to every enquiry within 24 hours, usually sooner. WhatsApp is the fastest route; email works just as well if you prefer to send details or files.',
  },
  {
    q: 'Do you work with businesses in Kuwait and the UK?',
    a: 'Yes. Kuwait and the UK are our two focus markets, and we also work with clients in the US, Canada, Europe and Australia. Everything is delivered remotely, so there is no need to meet in person.',
  },
  {
    q: 'What should I include in my first message?',
    a: 'Your business type, the website address if you have one, what you want to achieve (more calls, more bookings, a rebuild, better Google rankings) and any deadline. A few lines is plenty — we will ask follow-up questions.',
  },
  {
    q: 'Is the first call free?',
    a: 'Yes. The first conversation and the quote are free, and you will know the scope and price range before you commit to anything.',
  },
  {
    q: 'Which time zones do you cover?',
    a: 'We are based in Pakistan (PKT, UTC+5). That overlaps comfortably with Kuwait business hours and with UK mornings, so calls with both markets are easy to schedule.',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro kicker="Contact" h1={TITLE} trail={[{ name: 'Contact', path: '/contact' }]}>
        <p>
          Tell us what you are trying to fix — missed calls, a slow website, invisible Google rankings or a repetitive manual process — and we will reply within 24 hours with
          a clear next step and a price range. No sales pressure, no long forms.
        </p>
      </PageIntro>
      <Contact />
      <ProseSection heading="Where we work and how to reach us" className="pb-12">
        <p>
          Devtimize is a small, founder-led studio run by Shoaib Liaqat from Pakistan. We build websites, run technical SEO and set up{' '}
          <Link href="/ai-receptionist">AI receptionists</Link> for businesses in <strong>Kuwait</strong> and the <strong>United Kingdom</strong>, as well as clients in the
          US, Canada, Europe and Australia.
        </p>
        <ul>
          <li><strong>Email:</strong> devtimize@gmail.com — best for briefs, files and formal quotes.</li>
          <li><strong>WhatsApp:</strong> +923104745649 — fastest for quick questions and booking a call.</li>
          <li><strong>Response time:</strong> within 24 hours.</li>
        </ul>
        <p>
          Not sure where to start? Read about our <Link href="/services">services</Link>, look at the <Link href="/projects">projects we have shipped</Link>, or watch the{' '}
          <Link href="/demo">AI receptionist demo</Link>. If you are in Kuwait, see <Link href="/web-development-kuwait">website development in Kuwait</Link> and{' '}
          <Link href="/seo-services-kuwait">SEO services in Kuwait</Link>; in the UK, see <Link href="/web-development-uk">web development for UK small businesses</Link> and{' '}
          <Link href="/seo-services-uk">SEO services for UK small businesses</Link>.
        </p>
      </ProseSection>
      <FaqSection faqs={FAQS} heading="Contact FAQ" className="pb-24" />
    </>
  );
}
