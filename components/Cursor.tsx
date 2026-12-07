'use client';

import { useEffect, useRef } from 'react';

/**
 * Desktop-only custom cursor: a dot plus a trailing ring that grows over links/buttons and
 * shows "View" over project cards. Skipped on touch devices and for reduced motion.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('has-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, scale = 1;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as HTMLElement | null;
      const card = t?.closest('a[href^="/projects/"]');
      const link = t?.closest('a,button,[role="tab"],input,textarea,select');
      scale = card ? 3.2 : link ? 1.9 : 1;
      if (label.current) label.current.textContent = card ? 'View' : '';
    };
    const tick = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) scale(${scale})`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); document.documentElement.classList.remove('has-cursor'); };
  }, []);

  return (
    <>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[90] -ml-5 -mt-5 hidden h-10 w-10 items-center justify-center rounded-full border border-signal/80 mix-blend-difference [.has-cursor_&]:flex" aria-hidden="true">
        <span ref={label} className="text-[5px] font-bold uppercase tracking-wider text-white" />
      </div>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[90] -ml-[3px] -mt-[3px] hidden h-1.5 w-1.5 rounded-full bg-signal [.has-cursor_&]:block" aria-hidden="true" />
    </>
  );
}
