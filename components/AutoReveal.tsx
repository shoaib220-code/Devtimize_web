'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const SELECTOR = 'main h2, main h3, main .rounded-3xl, main .rounded-2xl, main table, main figure, main blockquote, main li.group';

/**
 * Gives every inner page the same scroll-in motion as the homepage without editing each template.
 * Progressive enhancement: content is in the HTML and fully visible; only elements that start below the fold
 * are animated as they arrive (headings are unmasked, cards rise in sequence), and images inside clipped
 * frames drift with scroll (parallax). Skipped on the homepage (its sections animate themselves) and for reduced motion.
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
      el.classList.add(el.tagName === 'H2' ? 'rv-h' : 'rv');
      el.style.transitionDelay = `${(i % 3) * 90}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    targets.forEach((el) => io.observe(el));

    // Parallax: images that sit in an overflow-hidden frame slide slowly against the scroll.
    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('main img')).filter((img) => {
      if (img.closest('[data-no-reveal]')) return false;
      const f = img.parentElement;
      return !!f && getComputedStyle(f).overflow === 'hidden' && f.getBoundingClientRect().height > 160;
    });
    imgs.forEach((img) => img.classList.add('px-img'));
    let raf = 0;
    const paint = () => {
      raf = 0;
      for (const img of imgs) {
        const r = img.parentElement!.getBoundingClientRect();
        if (r.bottom < -50 || r.top > innerHeight + 50) continue;
        const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1..1 around the viewport centre
        img.style.setProperty('--py', `${Math.max(-1, Math.min(1, k)) * -22}px`);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    if (imgs.length) { paint(); window.addEventListener('scroll', onScroll, { passive: true }); }
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); imgs.forEach((i) => i.classList.remove('px-img')); };
  }, [path]);

  return null;
}
