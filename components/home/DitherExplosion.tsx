'use client';

import { useEffect, useRef } from 'react';

const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];
const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const smooth = (a: number) => a * a * (3 - 2 * a);

/**
 * A sphere rendered with ordered (Bayer) dithering that bursts into pixels as you scroll through.
 * Canvas2D, scroll-driven, paused when off-screen.
 */
export function DitherExplosion() {
  const wrap = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = cv.current!;
    const ctx = canvas.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, visible = true, W = 0, H = 0, dpr = 1;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      const box = wrap.current!.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      const p = reduce ? 0.2 : Math.min(1, Math.max(0, -box.top / Math.max(1, span)));
      const e = smooth(Math.min(1, Math.max(0, (p - 0.3) / 0.7)));
      if (label.current) label.current.style.opacity = String(Math.min(1, Math.max(0, (p - 0.55) / 0.25)));

      const cell = W < 640 ? 7 : 9;
      const cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      const cx = W / 2, cy = H / 2;
      const R = Math.min(W, H) * (0.34 + 0.04 * Math.sin(time / 900));
      const t = time / 1200;

      ctx.clearRect(0, 0, W, H);
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const x = gx * cell + cell / 2, y = gy * cell + cell / 2;
          const nx = (x - cx) / R, ny = (y - cy) / R;
          const r2 = nx * nx + ny * ny;
          if (r2 > 1) continue;
          const nz = Math.sqrt(1 - r2);
          let l = Math.max(0, nx * -0.45 + ny * -0.55 + nz * 0.7);
          l += 0.14 * Math.sin(ny * 9 + nx * 5 + t * 2);
          if (l <= BAYER[gy & 7][gx & 7] / 64) continue;

          const h = hash(gx, gy);
          const d = Math.sqrt(r2) || 0.001;
          const push = e * e * W * (0.25 + h * 0.7);
          const px = x + (nx / d) * push + (h - 0.5) * e * 60;
          const py = y + (ny / d) * push + (hash(gy, gx) - 0.5) * e * 60;
          const size = cell * (1 - e * (0.45 + h * 0.5));
          if (size <= 0.6) continue;
          ctx.fillStyle = l > 0.82 ? '#f4f0e6' : l > 0.45 ? '#ff5a1f' : '#d8430c';
          ctx.globalAlpha = 1 - e * 0.55 * h;
          ctx.fillRect(px - size / 2, py - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <section ref={wrap} className="relative h-[260vh] bg-ink text-paper">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="container-x absolute inset-x-0 top-24 z-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal">Ship it</p>
          <h2 className="font-display max-w-xl text-4xl font-bold md:text-6xl">Ideas don’t count until they’re live.</h2>
        </div>
        <canvas ref={cv} className="absolute inset-0 h-full w-full" role="img" aria-label="An orange sphere made of dithered pixels that bursts apart as you scroll" />
        <div ref={label} className="pointer-events-none absolute inset-x-0 bottom-20 z-10 text-center opacity-0">
          <p className="font-display text-3xl font-bold md:text-5xl">So let’s ship yours.</p>
        </div>
      </div>
    </section>
  );
}
