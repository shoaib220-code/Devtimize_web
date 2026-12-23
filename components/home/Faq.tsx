'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import faqs from '@/content/data/faqs.json';
import { Reveal } from '@/components/Reveal';

export function Faq({ items = faqs.home, heading = 'Straight answers before you ask.' }: { items?: { q: string; a: string }[]; heading?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal-deep">Questions</p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">{heading}</h2>
        </Reveal>
        <div className="divide-y divide-line border-y border-line">
          {items.map((f, i) => (
            <div key={f.q}>
              <h3>
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl font-semibold"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {f.q}
                  <Plus className={`shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45 text-signal' : ''}`} />
                </button>
              </h3>
              {/* Always rendered so every answer is in the server HTML; closed panels are collapsed and inert. */}
              <div
                className="grid transition-[grid-template-rows,opacity] duration-300 ease-in-out"
                style={{ gridTemplateRows: open === i ? '1fr' : '0fr', opacity: open === i ? 1 : 0 }}
                inert={open !== i}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pr-10 leading-relaxed text-muted">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
