/**
 * A hand-drawn pencil sketch of a small-business website: the "client's idea" half of the before/after.
 * Pure SVG: wobbly strokes from a seeded random (so server and client render identically), a pencil
 * displacement filter, double-struck lines, hatching, and margin notes in a handwriting font.
 */

let seed = 7;
const rnd = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const j = (n: number) => (rnd() - 0.5) * n;
const f = (n: number) => n.toFixed(1);

/** A slightly wrong straight line. */
const line = (x1: number, y1: number, x2: number, y2: number, w = 5) => {
  const mx = (x1 + x2) / 2 + j(w * 1.6);
  const my = (y1 + y2) / 2 + j(w * 1.6);
  return `M${f(x1 + j(w))} ${f(y1 + j(w))} Q${f(mx)} ${f(my)} ${f(x2 + j(w))} ${f(y2 + j(w))}`;
};
/** A rectangle drawn with four loose strokes that overshoot at the corners. */
const box = (x: number, y: number, w: number, h: number) => {
  const o = 9;
  return [line(x - o, y, x + w + o, y), line(x + w, y - o, x + w, y + h + o), line(x + w + o, y + h, x - o, y + h), line(x, y + h + o, x, y - o)].join(' ');
};
const ellipse = (cx: number, cy: number, rx: number, ry: number) => {
  const pts: string[] = [];
  const n = 14;
  const off = rnd() * 6;
  for (let i = 0; i <= n + 2; i++) {
    const a = ((i + off / 6) / n) * Math.PI * 2;
    const k = 1 + j(0.05);
    pts.push(`${f(cx + Math.cos(a) * rx * k)} ${f(cy + Math.sin(a) * ry * k)}`);
  }
  return `M${pts[0]} ` + pts.slice(1).map((p) => `L${p}`).join(' ');
};
/** A wavy scribble that stands in for a line of text. */
const scribble = (x: number, y: number, w: number) => {
  let d = `M${f(x)} ${f(y)}`;
  for (let px = x; px < x + w; px += 26) d += ` q${f(6 + j(4))} ${f(-9 + j(5))} ${f(13)} ${f(j(3))} t${f(13)} ${f(j(4))}`;
  return d;
};
/** Parallel diagonal shading strokes; the caller clips them to the box they fill. */
const hatch = (x: number, y: number, w: number, h: number, gap = 22) => {
  let d = '';
  for (let i = 0; i < w + h; i += gap) d += line(x + i, y + h, x + i - h, y, 3) + ' ';
  return d;
};

export function PencilSketch() {
  seed = 7; // identical output on server and client

  const strokes = [
    box(70, 50, 1460, 900), // browser window
    line(70, 130, 1530, 130),
    ellipse(120, 90, 10, 10), ellipse(160, 90, 10, 10), ellipse(200, 90, 10, 10),
    box(260, 70, 900, 40), // address bar
    // nav
    ellipse(180, 215, 46, 40), line(160, 195, 190, 215), line(190, 215, 165, 237), line(165, 237, 200, 238), // logo with a bolt
    scribble(250, 220, 180),
    scribble(850, 222, 110), scribble(1000, 222, 110), scribble(1150, 222, 110), box(1290, 188, 170, 62),
    line(90, 290, 1510, 290),
    // hero
    scribble(130, 400, 560), scribble(130, 460, 480), scribble(130, 520, 520),
    scribble(130, 585, 380), scribble(130, 625, 330),
    box(130, 690, 240, 78), box(400, 690, 220, 78),
    box(780, 350, 640, 420), line(780, 350, 1420, 770), line(1420, 350, 780, 770), // photo placeholder with X
    // services
    box(130, 830, 400, 90), box(600, 830, 400, 90), box(1070, 830, 350, 90),
  ].join(' ');

  const shading = [hatch(780, 350, 640, 420, 30), hatch(130, 690, 240, 78, 14)].join(' ');

  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="Pencil sketch of the client's original website idea">
      <defs>
        <filter id="pencil" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
        </filter>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" />
          <feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.18  0 0 0 0 0.14  0 0 0 0.55 0" />
        </filter>
        <clipPath id="shade"><rect x="780" y="350" width="640" height="420" /><rect x="130" y="690" width="240" height="78" /></clipPath>
        <marker id="arr" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M1 1 L11 6 L1 11" fill="none" stroke="#b6402a" strokeWidth="2" strokeLinecap="round" />
        </marker>
      </defs>

      <rect width="1600" height="1000" fill="#f3efe4" />
      <g stroke="#cfd7e6" strokeWidth="1.5" opacity="0.7">
        {Array.from({ length: 26 }, (_, i) => <line key={i} x1="0" x2="1600" y1={40 + i * 38} y2={40 + i * 38} />)}
        <line x1="60" x2="60" y1="0" y2="1000" stroke="#e8b3a8" strokeWidth="2" />
      </g>

      <g filter="url(#pencil)" fill="none" stroke="#2c2b28" strokeLinecap="round" strokeLinejoin="round">
        <path d={strokes} strokeWidth="4.5" opacity="0.9" />
        <path d={strokes} strokeWidth="2" opacity="0.55" transform="translate(2.5 -2)" />
        <path d={shading} strokeWidth="1.8" opacity="0.28" clipPath="url(#shade)" />
        <g strokeWidth="4" opacity="0.9">
          {/* little icons in the service boxes */}
          <path d={ellipse(190, 875, 26, 26)} /><path d={line(180, 902, 200, 902, 3)} />
          <path d={box(660, 855, 44, 44)} /><path d={line(676, 855, 676, 835, 3) + line(690, 855, 690, 835, 3)} />
          <path d={line(1110, 900, 1140, 850) + line(1140, 850, 1170, 900) + line(1110, 900, 1170, 900)} />
          <path d={scribble(250, 862, 220) + scribble(250, 892, 170)} strokeWidth="3" />
          <path d={scribble(730, 862, 220) + scribble(730, 892, 170)} strokeWidth="3" />
          <path d={scribble(1200, 862, 190) + scribble(1200, 892, 140)} strokeWidth="3" />
        </g>
      </g>

      <g fontFamily="var(--font-hand), 'Segoe Print', 'Comic Sans MS', cursive" fill="#2c2b28" filter="url(#pencil)">
        <text x="1318" y="228" fontSize="34" textAnchor="middle" transform="rotate(-3 1318 220)">Call us!!</text>
        <text x="255" y="728" fontSize="38" textAnchor="middle" transform="rotate(-2 255 728)">GET QUOTE</text>
        <text x="510" y="728" fontSize="34" textAnchor="middle">our work</text>
        <text x="1100" y="568" fontSize="40" textAnchor="middle" transform="rotate(-6 1100 568)">photo of our van?</text>
        <text x="130" y="372" fontSize="44" transform="rotate(-1 130 372)">BEST ELECTRICIANS IN TOWN</text>
      </g>

      <g fontFamily="var(--font-hand), 'Segoe Print', 'Comic Sans MS', cursive" fill="#b6402a" stroke="#b6402a" filter="url(#pencil)">
        <g stroke="none">
          <text x="300" y="168" fontSize="38" transform="rotate(-4 300 168)">logo bigger!!</text>
          <text x="560" y="320" fontSize="34" transform="rotate(2 560 320)">lots of text, people read</text>
          <text x="1090" y="1000" fontSize="36" transform="rotate(-3 1090 1000)">make it look MODERN?</text>
        </g>
        <g fill="none" strokeWidth="3" strokeLinecap="round" markerEnd="url(#arr)">
          <path d="M330 178 C 290 190, 250 200, 232 207" />
          <path d="M1230 992 C 1210 960, 1140 940, 1100 930" />
        </g>
        <ellipse cx="1318" cy="218" rx="108" ry="46" fill="none" strokeWidth="3" transform="rotate(-3 1318 218)" />
      </g>

      <rect width="1600" height="1000" filter="url(#grain)" opacity="0.5" style={{ mixBlendMode: 'multiply' }} />
    </svg>
  );
}
