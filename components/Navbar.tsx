'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV, waLink } from '@/lib/site';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  // Only the homepage hero is dark behind the bar; every other page needs a solid bar to stay legible.
  const solid = path !== '/';

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // PageTransition intercepts link clicks before React's onClick runs, so close the menu once the new route is in place.
  useEffect(() => { setOpen(false); }, [path]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid || scrolled || open ? 'bg-ink/90 backdrop-blur-md border-b border-line-dark' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="font-display text-2xl font-bold text-paper" onClick={() => setOpen(false)}>
          devtimize<span className="text-signal">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-paper/75 transition-colors hover:text-paper">
              {l.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/contact" className="rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-signal-deep">
            Get a quote
          </Link>
        </div>

        <button className="grid h-11 w-11 place-items-center text-paper md:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>

      {/* Rendered outside <header>: its backdrop-blur would otherwise become the containing block of this fixed panel and collapse it. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed inset-x-0 top-16 bottom-0 z-[49] overflow-y-auto bg-ink px-5 pb-10 pt-6 md:hidden"
          >
            <ul className="space-y-1">
              {NAV.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block border-b border-line-dark py-4 font-display text-3xl font-semibold text-paper">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <Link href="/contact" onClick={() => setOpen(false)} className="rounded-full bg-signal px-6 py-4 text-center font-semibold text-white">
                Get a quote
              </Link>
              <a href={waLink()} data-link-location="mobile_menu" className="rounded-full border border-line-dark px-6 py-4 text-center font-semibold text-paper">
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
