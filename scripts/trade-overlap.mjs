// Fails (exit 1) if any two trades' pages for the same service share more than 30% of their text,
// and reports how much each trade page shares with the rest of the site's published copy.
// Usage: node scripts/trade-overlap.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const ts = require('typescript');

const DIR = 'lib/trades';
const LIMIT = 0.3;
const N = 8; // words per shingle

const load = (file) => {
  const src = fs.readFileSync(path.join(DIR, file), 'utf8');
  const out = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: 'ES2020' } }).outputText;
  const m = { exports: {} };
  new Function('module', 'exports', 'require', out)(m, m.exports, () => ({}));
  return Object.values(m.exports)[0];
};
const trades = fs.readdirSync(DIR).filter((f) => f.endsWith('.ts') && !['types.ts', 'index.ts', 'hub.ts'].includes(f)).map(load);

const flat = (o, a = []) => {
  if (typeof o === 'string') a.push(o);
  else if (Array.isArray(o)) o.forEach((x) => flat(x, a));
  else if (o && typeof o === 'object') Object.values(o).forEach((v) => flat(v, a));
  return a;
};
const words = (t) => t.toLowerCase().replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[^a-z0-9$%\s]/g, ' ').split(/\s+/).filter(Boolean);
const shingles = (t) => { const w = words(t); const s = new Set(); for (let i = 0; i + N <= w.length; i++) s.add(w.slice(i, i + N).join(' ')); return { s, count: w.length }; };
const share = (a, b) => { let c = 0; a.s.forEach((x) => b.s.has(x) && c++); return a.s.size ? c / a.s.size : 0; };

let fail = false;
const pct = (x) => (x * 100).toFixed(1) + '%';

console.log('WORD COUNTS');
for (const t of trades) for (const [k, p] of Object.entries(t.services)) console.log(String(shingles(flat(p).join(' ')).count).padStart(5), `/${t.slug}/${k}`);

console.log('\nCROSS-TRADE OVERLAP (same service page)');
for (const k of ['website-design', 'seo', 'ai-receptionist']) {
  for (let i = 0; i < trades.length; i++) for (let j = i + 1; j < trades.length; j++) {
    const a = shingles(flat(trades[i].services[k]).join(' ')), b = shingles(flat(trades[j].services[k]).join(' '));
    const r = Math.max(share(a, b), share(b, a));
    console.log(`${pct(r).padStart(6)}  ${trades[i].slug} vs ${trades[j].slug}  /${k}`);
    if (r > LIMIT) fail = true;
  }
}
if (trades.length < 2) console.log('(only one trade so far, nothing to compare across trades)');

console.log('\nOVERLAP WITH EXISTING SITE COPY (industry pages and landing pages)');
const site = [];
for (const f of ['content/data/industries.json', 'content/data/landing-pages.json']) site.push(...flat(JSON.parse(fs.readFileSync(f, 'utf8'))));
const siteS = shingles(site.join(' '));
for (const t of trades) for (const [k, p] of Object.entries(t.services)) {
  const r = share(shingles(flat(p).join(' ')), siteS);
  console.log(`${pct(r).padStart(6)}  /${t.slug}/${k}`);
  if (r > LIMIT) fail = true;
}

console.log('\nHUB AND SAME-TRADE OVERLAP');
const hubSrc = ts.transpileModule(fs.readFileSync(path.join(DIR, 'hub.ts'), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: 'ES2020' } }).outputText;
const hm = { exports: {} }; new Function('module', 'exports', 'require', hubSrc)(hm, hm.exports, () => ({}));
const hubS = shingles(flat(hm.exports.hub).join(' '));
console.log(String(hubS.count).padStart(5), 'words /home-service-marketing');
for (const t of trades) {
  const keys = Object.keys(t.services);
  for (const k of keys) {
    const a = shingles(flat(t.services[k]).join(' '));
    const r = Math.max(share(a, hubS), share(hubS, a));
    console.log(`${pct(r).padStart(6)}  hub vs /${t.slug}/${k}`);
    if (r > LIMIT) fail = true;
    for (const k2 of keys) if (k2 > k) {
      const b = shingles(flat(t.services[k2]).join(' '));
      const r2 = Math.max(share(a, b), share(b, a));
      console.log(`${pct(r2).padStart(6)}  /${t.slug}/${k} vs /${k2}`);
      if (r2 > LIMIT) fail = true;
    }
  }
}
console.log(fail ? '\nFAIL: more than 30% shared text' : '\nOK: under 30%');
process.exit(fail ? 1 : 0);
