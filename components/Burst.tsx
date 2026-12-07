'use client';

import { useEffect } from 'react';

/** Small particle burst from the click point on primary (orange) buttons and links. */
export function Burst() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onDown = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest('a,button');
      if (!t || !/\bbg-signal\b/.test(t.className.toString())) return;
      const colors = ['#ff5a1f', '#f4f0e6', '#1d8a90', '#ffb08a'];
      for (let i = 0; i < 14; i++) {
        const d = document.createElement('span');
        const a = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
        const dist = 38 + Math.random() * 46;
        const size = 4 + Math.random() * 5;
        d.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:${size}px;height:${size}px;margin:-${size / 2}px 0 0 -${size / 2}px;border-radius:${Math.random() > 0.5 ? '50%' : '2px'};background:${colors[i % colors.length]};pointer-events:none;z-index:96`;
        document.body.appendChild(d);
        d.animate(
          [{ transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * dist}px,${Math.sin(a) * dist + 18}px) scale(0) rotate(${Math.random() * 360}deg)`, opacity: 0 }],
          { duration: 650 + Math.random() * 250, easing: 'cubic-bezier(.2,.7,.3,1)' },
        ).onfinish = () => d.remove();
      }
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);
  return null;
}
