import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { services } from '@/lib/services-data';
import { servicesFaqs } from '@/lib/services-faq';
import { PageIntro } from '@/components/seo/PageIntro';
import { PageCta } from '@/components/ui/PageCta';
import { Faq } from '@/components/home/Faq';

export const ServicesPageContent = () => (
  <>
    <PageIntro kicker="Our expertise" h1="Specialized services." trail={[{ name: 'Services', path: '/services' }]}>
      <p>A full suite of digital services built by one senior team: from websites and apps to AI and cloud, with clear prices up front.</p>
    </PageIntro>
    <section className="bg-paper py-16 md:py-24">
      <div className="container-x grid gap-6">
        {services.map((s, i) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="group grid gap-8 rounded-3xl border border-line bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-ink hover:shadow-[0_30px_60px_-30px_rgba(18,19,22,0.5)] md:p-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="font-display mt-2 text-3xl font-bold group-hover:text-signal-deep md:text-4xl">{s.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{s.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-2">{s.stack.map((t) => <li key={t} className="rounded-full bg-paper-2 px-3 py-1 font-mono text-xs text-muted">{t}</li>)}</ul>
              <span className="mt-7 inline-flex items-center gap-2 font-semibold">Learn more <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
            </div>
            <div className="rounded-2xl bg-ink p-7 text-paper">
              <h3 className="font-display text-xl font-bold">What we deliver</h3>
              <ul className="mt-5 space-y-3">
                {s.features.map((f) => <li key={f} className="flex gap-3 text-paper/80"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-signal" />{f}</li>)}
              </ul>
            </div>
          </Link>
        ))}
      </div>
    </section>
    <Faq items={servicesFaqs} heading="Common questions about our services." />
    <PageCta />
  </>
);
