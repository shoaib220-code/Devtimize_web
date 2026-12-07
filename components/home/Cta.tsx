'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { MessageCircle, Mail } from 'lucide-react';
import { Magnetic } from '@/components/Magnetic';
import { SITE, waLink } from '@/lib/site';

export function Cta() {
  return (
    <section className="px-4 pb-20 md:px-10 md:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-signal p-8 text-white md:p-20"
      >
        <div className="relative">
          <p className="font-mono text-sm uppercase tracking-widest text-white/80">Let’s work together</p>
          <h2 className="font-display mt-4 max-w-4xl text-5xl font-bold leading-[0.98] md:text-8xl">Have a project in mind?</h2>
          <p className="mt-6 max-w-xl text-lg text-white/90">Tell us what you need. You get a reply within 24 hours and a clear quote, no pressure.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Magnetic><Link href="/contact" className="inline-block rounded-full bg-ink px-9 py-5 text-lg font-semibold text-paper">Get a quote</Link></Magnetic>
            <Magnetic>
              <a href={waLink()} className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-9 py-5 text-lg font-semibold transition-colors hover:bg-white hover:text-signal-deep">
                <MessageCircle size={20} /> WhatsApp
              </a>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-9 py-5 text-lg font-semibold transition-colors hover:bg-white hover:text-signal-deep">
                <Mail size={20} /> Email
              </a>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
