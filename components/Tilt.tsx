'use client';

import { useRef, type ReactNode } from 'react';

/** 3D tilt + moving glare that follows the pointer. Mouse only; static for touch and reduced motion. */
export function Tilt({ children, max = 9, className = '' }: { children: ReactNode; max?: number; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !el.current) return;
    const r = el.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.current.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateZ(0)`;
    el.current.style.setProperty('--gx', `${px * 100}%`);
    el.current.style.setProperty('--gy', `${py * 100}%`);
  };
  const leave = () => { if (el.current) el.current.style.transform = ''; };
  return (
    <div ref={el} onPointerMove={move} onPointerLeave={leave} className={`tilt relative transition-transform duration-300 ease-out will-change-transform motion-reduce:transform-none ${className}`}>
      {children}
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 [.tilt:hover_&]:opacity-100" style={{ background: 'radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,0.22), transparent 55%)' }} aria-hidden="true" />
    </div>
  );
}
