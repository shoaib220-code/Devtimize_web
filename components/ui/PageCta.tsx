import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/site';

export function PageCta({ title = 'Have a project in mind?', text = 'Tell us what you need. You get a reply within 24 hours and a clear quote.' }: { title?: string; text?: string }) {
  return (
    <section className="px-4 pb-20 md:px-10 md:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-signal p-8 text-white md:p-16">
        <h2 className="font-display relative max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{title}</h2>
        <p className="relative mt-4 max-w-xl text-lg text-white/90">{text}</p>
        <div className="relative mt-8 flex flex-wrap gap-4">
          <Link href="/contact" className="rounded-full bg-ink px-8 py-4 font-semibold text-paper transition-transform hover:-translate-y-0.5">Get a quote</Link>
          <a href={waLink()} className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-8 py-4 font-semibold transition-colors hover:bg-white hover:text-signal-deep"><MessageCircle size={18} /> WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
