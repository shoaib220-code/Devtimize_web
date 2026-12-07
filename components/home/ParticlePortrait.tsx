'use client';

import { useEffect, useRef } from 'react';
import team from '@/content/data/team.json';

type P = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number; c: string };

/**
 * Founder portrait made of particles sampled from the photo. They spring back to their place and
 * scatter away from the cursor. Pure Canvas2D, ~7k points, paused off-screen.
 */
export function ParticlePortrait() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const founder = team.members[0];

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -9999, y: -9999, down: false };
    let parts: P[] = [];
    let raf = 0;
    let visible = true;
    let W = 0, H = 0, dpr = 1;
    let imgEl: HTMLImageElement | null = null;

    const build = () => {
      if (!imgEl) return;
      const rect = wrap.current!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width; H = rect.height;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // crop to head and shoulders of the photo
      const sx = imgEl.width * 0.2, sw = imgEl.width * 0.6;
      const sy = imgEl.height * 0.11, sh = imgEl.height * 0.45;
      const cols = Math.round(Math.min(200, W / 2.4));
      const rows = Math.round(cols * (sh / sw));
      const off = document.createElement('canvas');
      off.width = cols; off.height = rows;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      o.drawImage(imgEl, sx, sy, sw, sh, 0, 0, cols, rows);
      const data = o.getImageData(0, 0, cols, rows).data;
      const L: number[] = [];
      for (let i = 0; i < data.length; i += 4) L.push((0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2]) / 255);
      // unsharp mask: local contrast makes eyes, brows, beard and collar read clearly
      const blur = new Array(L.length).fill(0);
      const rad = 5;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        let sum = 0, n = 0;
        for (let dy = -rad; dy <= rad; dy += 2) for (let dx = -rad; dx <= rad; dx += 2) {
          const yy = y + dy, xx = x + dx;
          if (yy >= 0 && yy < rows && xx >= 0 && xx < cols) { sum += L[yy * cols + xx]; n++; }
        }
        blur[y * cols + x] = sum / n;
      }
      for (let i = 0; i < L.length; i++) L[i] = L[i] + 2.4 * (L[i] - blur[i]);
      const sorted = [...L].sort((a, b) => a - b);
      const lo = sorted[Math.floor(sorted.length * 0.04)], hi = sorted[Math.floor(sorted.length * 0.97)];
      const cell = Math.min(W / cols, H / rows);
      const ox = (W - cols * cell) / 2, oy = (H - rows * cell) / 2;
      parts = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          // soft elliptical vignette drops the photo background
          const ex = (x / cols - 0.5) / 0.46, ey = (y / rows - 0.46) / 0.62;
          if (ex * ex + ey * ey > 1) continue;
          let lum = (L[y * cols + x] - lo) / (hi - lo);
          lum = Math.min(1, Math.max(0, lum));
          lum = lum * lum * (3 - 2 * lum); // contrast curve
          if (lum < 0.3) continue;
          const hx = ox + x * cell + cell / 2, hy = oy + y * cell + cell / 2;
          const warm = lum > 0.7;
          parts.push({
            hx, hy,
            x: reduce ? hx : hx + (Math.random() - 0.5) * W,
            y: reduce ? hy : hy + (Math.random() - 0.5) * H,
            vx: 0, vy: 0,
            r: cell * (0.22 + lum * 0.5),
            c: warm ? `rgb(244,${Math.round(190 + lum * 40)},${Math.round(150 + lum * 80)})` : `rgb(255,${Math.round(70 + lum * 80)},${Math.round(20 + lum * 40)})`,
          });
        }
      }
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      const R = Math.max(70, W * 0.14);
      for (const p of parts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1;
          const f = ((R - d) / R) * (mouse.down ? 9 : 4.5);
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.vx += (p.hx - p.x) * 0.045;
        p.vy += (p.hy - p.y) * 0.045;
        p.vx *= 0.86; p.vy *= 0.86;
        p.x += p.vx; p.y += p.vy;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fill();
      }
    };

    const img = new window.Image();
    img.src = founder.image;
    img.onload = () => { imgEl = img; build(); frame(); };

    const rectOf = () => cv.getBoundingClientRect();
    const onMove = (e: PointerEvent) => { const r = rectOf(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -9999; mouse.down = false; };
    const onDown = () => (mouse.down = true);
    const onUp = () => (mouse.down = false);
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerleave', onLeave);
    cv.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    const ro = new ResizeObserver(() => build());
    ro.observe(wrap.current!);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);

    return () => {
      cancelAnimationFrame(raf);
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerleave', onLeave);
      cv.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      ro.disconnect();
      io.disconnect();
    };
  }, [founder.image]);

  return (
    <section className="bg-ink py-24 text-paper md:py-36">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-signal">The founder</p>
          <h2 className="font-display text-4xl font-bold md:text-6xl">One person, accountable for everything.</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/70">
            {founder.name} designs, builds and ships every project personally. No account managers, no hand-offs: when you message, the person who wrote your code answers.
          </p>
          <dl className="mt-8 space-y-3 text-paper/85">
            <div className="flex gap-3"><dt className="w-24 shrink-0 text-paper/50">Role</dt><dd>Founder &amp; CEO</dd></div>
            <div className="flex gap-3"><dt className="w-24 shrink-0 text-paper/50">Education</dt><dd>{founder.edu}</dd></div>
            <div className="flex gap-3"><dt className="w-24 shrink-0 text-paper/50">Works with</dt><dd>{founder.skills}</dd></div>
          </dl>
          <p className="mt-8 text-sm text-paper/45">Move your cursor over the portrait. Click and hold to push harder.</p>
        </div>
        <div ref={wrap} className="relative mx-auto aspect-square w-full max-w-lg">
          <canvas ref={canvas} className="absolute inset-0 touch-pan-y" role="img" aria-label={`Particle portrait of ${founder.name}, founder of Devtimize`} />
        </div>
      </div>
    </section>
  );
}
