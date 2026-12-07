'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'motion/react';

/**
 * Curtain between pages. Internal link clicks are intercepted: the curtain wipes up over the
 * screen, the route changes underneath it, then it wipes off once the new path is in place.
 * Falls back to a normal navigation for modified clicks, hash links, new tabs and reduced motion.
 */
export function PageTransition() {
  const router = useRouter();
  const path = usePathname();
  const [state, setState] = useState<'idle' | 'cover' | 'reveal'>('idle');
  const target = useRef<string | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onClick = (e: MouseEvent) => {
      if (reduced.current || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page or hash jump
      e.preventDefault();
      e.stopPropagation(); // keep next/link from navigating on its own; we push after the curtain closes
      target.current = url.pathname + url.search + url.hash;
      setState('cover');
    };
    document.addEventListener('click', onClick, true); // capture: run before next/link's own handler
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // the new route has rendered: lift the curtain
  useEffect(() => {
    if (state === 'cover' && target.current === null) return;
    if (state === 'cover' && path === target.current?.split(/[?#]/)[0]) {
      window.scrollTo(0, 0);
      setState('reveal');
    }
  }, [path, state]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[95] grid place-items-center bg-ink"
      initial={false}
      animate={state === 'cover' ? { y: '0%' } : state === 'reveal' ? { y: '-100%' } : { y: '100%' }}
      transition={state === 'idle' ? { duration: 0 } : { duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (state === 'cover' && target.current) router.push(target.current);
        if (state === 'reveal') { target.current = null; setState('idle'); }
      }}
      aria-hidden="true"
    >
      <p className="font-display text-5xl font-bold text-paper md:text-7xl">devtimize<span className="text-signal">.</span></p>
    </motion.div>
  );
}
