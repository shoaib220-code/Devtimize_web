'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const SELECTOR = 'main h2, main h3, main .rounded-3xl, main .rounded-2xl, main table, main figure, main blockquote';

/**
 * Gives every inner page the same scroll-in motion as the homepage without editing each template.
 * Progressive enhancement: content is in the HTML and fully visible; only elements that start below the fold
 * are faded up as they arrive. Skipped on the homepage (its sections animate themselves) and for reduced motion.
 */
export function AutoReveal() {
  const path = usePathname();

  useEffect(() => {
    if (path === '/' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const vh = window.innerHeight;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.parentElement?.closest(SELECTOR) && !el.closest('[data-no-reveal]') && el.getBoundingClientRect().top > vh * 0.92,
    );
    targets.forEach((el, i) => {
      el.classList.add('rv');
      el.style.transitionDelay = `${(i % 3) * 70}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  return null;
}
