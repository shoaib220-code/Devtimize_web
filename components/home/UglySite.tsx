'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/**
 * A deliberately dated, badly designed small-business site: the "their old website" half of the
 * before/after. Laid out on a fixed 1000x625 canvas and scaled to whatever box it is placed in.
 * It is a made-up illustration (not a real client's site).
 */
export function UglySite() {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.max(el.clientWidth / 1000, el.clientHeight / 625)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const bevel = { border: '3px outset #d4d0c8', background: '#c0c0c0', color: '#000', fontFamily: 'Arial, sans-serif', fontSize: 14, fontWeight: 700 } as const;

  return (
    <div ref={wrap} className="absolute inset-0 overflow-hidden" role="img" aria-label="An example of an outdated, hard-to-use small business website">
      <div
        className="absolute left-0 top-0 origin-top-left select-none"
        style={{ width: 1000, height: 625, transform: `scale(${scale})`, background: '#000080 repeating-linear-gradient(45deg, #000080 0 12px, #00006a 12px 24px)', fontFamily: '"Comic Sans MS", "Comic Sans", cursive', color: '#ffff00' }}
      >
        <div style={{ background: '#ff0000', color: '#ffff00', textAlign: 'center', fontSize: 30, fontWeight: 700, padding: '6px 0', textShadow: '3px 3px #000', letterSpacing: 2 }}>
          *** WELCOME 2 PARKER ELECTRICAL SOLUTIONS !!! ***
        </div>
        <div style={{ display: 'flex', gap: 4, padding: 6, background: '#808080' }}>
          {['HOME', 'ABOUT US', 'SERVICES', 'PRICES???', 'GALLERY', 'LINKS', 'GUESTBOOK', 'CONTACT'].map((t) => (
            <div key={t} style={{ ...bevel, padding: '6px 12px', flex: 1, textAlign: 'center' }}>{t}</div>
          ))}
        </div>

        <div style={{ display: 'flex', height: 'calc(100% - 88px)' }}>
          <div style={{ width: 190, background: '#00a0a0', borderRight: '4px ridge #fff', padding: 10, fontFamily: '"Times New Roman", serif', fontSize: 17, color: '#0000ee' }}>
            <div style={{ color: '#ff00ff', fontWeight: 700, fontSize: 19, textDecoration: 'underline', marginBottom: 8 }}>Quick Links</div>
            {['Click here', 'Click here too', 'Our Page 2', 'Old news (2009)', 'Sockets', 'Fuse boxes', 'More links'].map((t) => <div key={t} style={{ textDecoration: 'underline', margin: '5px 0' }}>&gt; {t}</div>)}
            <div style={{ marginTop: 14, border: '3px inset #fff', background: '#000', color: '#00ff00', fontFamily: 'Courier New, monospace', fontSize: 14, padding: 6, textAlign: 'center' }}>
              You are visitor no.<br />0 0 4 1 2 7
            </div>
            <div style={{ marginTop: 12, background: 'repeating-linear-gradient(45deg,#ffcc00 0 10px,#000 10px 20px)', color: '#000', fontWeight: 700, fontSize: 13, padding: '6px 4px', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>UNDER CONSTRUCTION</div>
          </div>

          <div style={{ flex: 1, padding: 14 }}>
            <div style={{ color: '#00ff00', fontSize: 34, fontWeight: 700, textAlign: 'center', textShadow: '3px 3px #ff00ff', marginBottom: 8 }}>~ Electricians In Southend ~</div>
            <div style={{ display: 'flex', gap: 14 }}>
              <div style={{ position: 'relative', width: 300, height: 235, border: '6px ridge #ffff00', flexShrink: 0, overflow: 'hidden', background: '#000' }}>
                <Image src="/images/projects/parker-electrical-solutions.jpg" alt="" fill sizes="300px" style={{ objectFit: 'fill', filter: 'blur(2.4px) saturate(2.4) contrast(1.4) hue-rotate(-30deg)', imageRendering: 'pixelated', transform: 'scaleX(1.5)' }} />
              </div>
              <div style={{ fontSize: 17, lineHeight: 1.25 }}>
                <p style={{ margin: 0, color: '#fff' }}>We are the <b style={{ color: '#ff0000', background: '#ffff00' }}>BEST</b> electricans in the area. We do lots of electrical things. Call us now for the lighting and also the sockets and many more things that you may need.</p>
                <p style={{ margin: '10px 0 0', color: '#00ffff' }}>Our website was made in 2008 by our nephew. Please sign our guestbook!!!</p>
                <div style={{ marginTop: 12, ...bevel, display: 'inline-block', padding: '10px 20px', fontSize: 22 }}>CLICK HERE TO CALL</div>
              </div>
            </div>
            <div style={{ marginTop: 12, background: '#ffff00', color: '#ff0000', fontWeight: 700, fontSize: 20, padding: '4px 10px', border: '3px dotted #ff0000', textAlign: 'center' }}>
              !!! 10% OFF IF YOU MENTION THIS PAGE !!! !!! 10% OFF !!!
            </div>
            <div style={{ marginTop: 8, color: '#c0c0c0', fontSize: 13, textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
              Best viewed in Internet Explorer 6 at 800x600 &nbsp;|&nbsp; Copyright 2008 &nbsp;|&nbsp; Not mobile friendly
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
