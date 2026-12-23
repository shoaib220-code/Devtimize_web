import { Metadata } from 'next';
import Link from 'next/link';
import { ogImage } from '@/lib/og';
import { AboutContent } from '@/components/AboutContent';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { ArrowUpRight } from 'lucide-react';
import { canonicalUrl } from '@/lib/seo';

const DESCRIPTION =
  'Devtimize is a founder-led studio that builds websites, Google Business Profile and local SEO, and AI receptionists for US home-service businesses, plus custom software. Meet Shoaib Liaqat.';

export const metadata: Metadata = {
  title: { absolute: 'About Devtimize: Websites & AI Receptionists for Home Services' },
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl('/about') },
  openGraph: {
    title: 'About Devtimize: Websites & AI Receptionists for Home Services',
    description: DESCRIPTION,
    url: canonicalUrl('/about'),
    siteName: 'Devtimize',
    locale: 'en_US',
    type: 'website',
    images: ogImage('About Devtimize', 'Founder-led studio for home-service marketing'),
  },
};

export default function About() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-28">
        <Breadcrumbs trail={[{ name: 'About', path: '/about' }]} />
      </div>
      <AboutContent />
      <section className="px-4 pb-24 md:px-12">
        <div className="mx-auto max-w-7xl space-y-20">
          {/* Founder story */}
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-signal">The founder story</p>
              <h2 className="font-display mt-3 text-3xl font-bold md:text-5xl">Small on purpose.</h2>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[['2024', 'Founded'], ['2', 'Focus markets'], ['1', 'Person you deal with']].map(([n, l]) => (
                  <div key={l} className="rounded-2xl bg-ink p-4 text-paper"><p className="font-display text-3xl font-bold text-signal">{n}</p><p className="mt-1 text-xs leading-snug text-paper/70">{l}</p></div>
                ))}
              </div>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-ink/75">
              <p>
                Devtimize started in 2024 when <strong className="text-ink">Shoaib Liaqat</strong>, a computer science graduate of Baba Guru Nanak University, began building software for clients from Nankana Sahib, Pakistan. The
                first projects were university portals, event apps and small-business websites. Over two years of shipping that work, the focus sharpened: websites that actually rank,
                automation that removes repetitive work, and AI receptionists that make sure no customer call goes unanswered.
              </p>
              <p className="border-l-4 border-signal pl-5 text-ink">
                The studio is deliberately small. When you hire Devtimize you deal with the person who designs, builds and supports your project — not an account manager relaying messages
                to a team you never meet. That is why we can move quickly and why we are honest about what we will and will not take on.
              </p>
            </div>
          </div>

          {/* Who we work with */}
          <div>
            <h2 className="font-display text-3xl font-bold md:text-5xl">Who we work with</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/75">
              Our two focus markets are <strong className="text-ink">Kuwait</strong> and the <strong className="text-ink">United Kingdom</strong>. We also work with clients in the US, Canada, Europe and Australia. Typical clients
              are local and professional-service businesses — dental clinics, law firms, real estate agencies, electricians, restaurants and clinics — plus startups that need a
              product built properly the first time.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                { t: 'Websites', a: ['/web-development-kuwait', 'Website development in Kuwait'], b: ['/web-development-uk', 'Web development for UK small businesses'] },
                { t: 'SEO', a: ['/seo-services-kuwait', 'SEO services in Kuwait'], b: ['/seo-services-uk', 'SEO services for UK small businesses'] },
                { t: 'AI receptionist', a: ['/ai-receptionist', 'AI receptionist'], b: ['/ai-receptionist', 'For law firms, dental clinics and real estate agencies'] },
              ].map((c) => (
                <div key={c.t} className="rounded-3xl border border-ink/10 bg-white/60 p-6">
                  <p className="font-display text-xl font-semibold">{c.t}</p>
                  <ul className="mt-4 space-y-2">
                    {[c.a, c.b].map(([href, label]) => (
                      <li key={label}><Link href={href} className="group inline-flex items-start gap-2 font-semibold text-signal-deep hover:underline underline-offset-4"><ArrowUpRight size={16} className="mt-1 shrink-0" />{label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* How we work */}
          <div>
            <h2 className="font-display text-3xl font-bold md:text-5xl">How we work</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                ['A free first conversation.', <>We ask what you are trying to achieve and what is getting in the way, then tell you honestly whether we are the right fit.</>],
                ['A fixed scope and a price range.', <>You know what is included and roughly what it costs before any work starts. See our <Link href="/services" className="font-semibold text-signal-deep underline-offset-4 hover:underline">services</Link> for ranges.</>],
                ['Build in the open.', <>You see working progress, not a big reveal at the end, and you can change direction early.</>],
                ['Launch, measure, support.', <>We launch, check that Google can crawl and index the result, and stay available for updates under a monthly <Link href="/services/maintenance" className="font-semibold text-signal-deep underline-offset-4 hover:underline">maintenance plan</Link> if you want one.</>],
              ].map(([t, d], i) => (
                <li key={i} className="relative rounded-3xl bg-ink p-6 text-paper">
                  <span className="font-display text-5xl font-bold text-signal/80">0{i + 1}</span>
                  <p className="font-display mt-3 text-lg font-semibold">{t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/70 [&_a]:text-signal">{d}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* What we build with */}
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <div>
              <h2 className="font-display text-3xl font-bold md:text-5xl">What we build with</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/75">
                Everything is deployed on modern hosting such as Vercel and AWS, with
                technical SEO — sitemaps, structured data, canonical URLs and Core Web Vitals — built in from day one.
              </p>
            </div>
            <div className="space-y-4">
              {[
                ['Websites', 'Next.js and React for fast, search-friendly websites'],
                ['Mobile', 'Flutter for mobile apps'],
                ['Back ends', 'Python, Flask, Laravel and .NET for back ends and portals'],
                ['AI', 'Large-language-model APIs for chatbots and voice agents'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white/60 px-5 py-4">
                  <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-widest text-signal">{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Proof */}
          <div className="rounded-[2rem] bg-ink p-8 text-paper md:p-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-signal">Proof, not promises</p>
            <h2 className="font-display mt-3 max-w-3xl text-3xl font-bold md:text-5xl">We would rather show results than adjectives.</h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-paper/75">
              Read how we took Parker Electrical Solutions from invisible to page 1 in the{' '}
              <Link href="/blog/parker-electrical-solutions-seo-case-study" className="font-semibold text-signal underline-offset-4 hover:underline">full SEO case study</Link>, browse the <Link href="/projects" className="font-semibold text-signal underline-offset-4 hover:underline">projects we have delivered</Link>, or read
              what <Link href="/testimonials" className="font-semibold text-signal underline-offset-4 hover:underline">clients say about working with us</Link>. When you are ready, we will reply within 24 hours.
            </p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-signal px-7 py-3.5 font-semibold text-white transition-transform hover:-translate-y-0.5">Get in touch <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
