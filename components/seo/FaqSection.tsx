import { JsonLd } from '@/components/JsonLd';
import { RichText } from '@/components/seo/RichText';
import { faqSchema } from '@/lib/seo';

/** Server-rendered FAQ (native <details>, answers are in the HTML) + FAQPage JSON-LD. */
export function FaqSection({
  faqs,
  heading = 'Frequently asked questions',
  className = '',
}: {
  faqs: { q: string; a: string }[];
  heading?: string;
  className?: string;
}) {
  return (
    <section className={`max-w-4xl mx-auto px-4 sm:px-6 md:px-12 ${className}`}>
      <JsonLd data={faqSchema(faqs)} />
      <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-8">{heading}</h2>
      <div className="space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="group border border-bg-stroke rounded-2xl bg-bg-surface open:border-acid-cyan/40">
            <summary className="cursor-pointer list-none p-5 font-bold text-text-primary flex items-center justify-between gap-4">
              <h3 className="text-base font-bold">{f.q}</h3>
              <span aria-hidden="true" className="text-acid-cyan font-mono group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="px-5 pb-5 text-text-secondary leading-relaxed"><RichText text={f.a} /></p>
          </details>
        ))}
      </div>
    </section>
  );
}
