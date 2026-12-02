#!/usr/bin/env node
/**
 * SEO audit: crawls every URL in the sitemap and checks the things that decide
 * whether Google will index and rank a page.
 *
 * Usage
 *   npm run build && npm start            # in one terminal (serves http://localhost:3000)
 *   node scripts/seo-audit.mjs            # audit the local build
 *   node scripts/seo-audit.mjs --base=https://www.devtimize.com   # audit production
 *   node scripts/seo-audit.mjs --links    # also print the inbound-link table
 *
 * Checks per page: HTTP 200 with no redirect, canonical === sitemap URL, exactly one
 * <h1>, title 30–60 chars, meta description 120–160 chars, word count, JSON-LD parses,
 * and inbound internal links (a page nobody links to is hard for Google to find).
 * Exits with code 1 if any ERROR is found (warnings do not fail the run).
 */

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split('=').slice(1).join('=') : fallback;
};
const BASE = flag('base', 'http://localhost:3000').replace(/\/$/, '');
const SHOW_LINKS = args.includes('--links');
const PROD = 'https://www.devtimize.com';

const MIN_WORDS = { default: 250 };

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');

async function get(url) {
  const res = await fetch(url, { redirect: 'manual', headers: { 'user-agent': 'devtimize-seo-audit' } });
  const body = res.status === 200 ? await res.text() : '';
  return { status: res.status, location: res.headers.get('location'), body };
}

function between(html, re) {
  const m = html.match(re);
  return m ? decode(m[1]).trim() : '';
}

function analyse(html) {
  const title = between(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaTag = html.match(/<meta[^>]+name=["']description["'][^>]*>/i)?.[0] ?? '';
  const description = decode(metaTag.match(/content=["']([^"']*)["']/i)?.[1] ?? '');
  const canonical = decode(html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i)?.[0].match(/href=["']([^"']*)["']/i)?.[1] ?? '');
  const robots = (html.match(/<meta[^>]+name=["']robots["'][^>]*>/i)?.[0].match(/content=["']([^"']*)["']/i)?.[1] ?? '').toLowerCase();
  const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/gi)].length;

  const jsonld = [];
  let jsonldErrors = 0;
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      jsonld.push(JSON.parse(m[1]));
    } catch {
      jsonldErrors++;
    }
  }

  // Word count of the visible body (scripts/styles/svg/nav/footer stripped).
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
  const text = main
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  const words = decode(text).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

  const links = new Set();
  for (const m of html.matchAll(/<a\s[^>]*href=["']([^"'#]+)(?:#[^"']*)?["']/gi)) {
    const href = decode(m[1]);
    if (href.startsWith('/') && !href.startsWith('//')) links.add(href.split('?')[0].replace(/\/+$/, '') || '/');
    else if (href.startsWith(PROD)) links.add(href.slice(PROD.length).split('?')[0].replace(/\/+$/, '') || '/');
  }
  return { title, description, canonical, robots, h1s, jsonld, jsonldErrors, words, links };
}

const pad = (v, n) => String(v).padEnd(n).slice(0, n);

async function main() {
  const sm = await get(`${BASE}/sitemap.xml`);
  if (sm.status !== 200) {
    console.error(`Cannot read ${BASE}/sitemap.xml (HTTP ${sm.status}). Is the server running?`);
    process.exit(2);
  }
  const urls = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
  console.log(`Auditing ${urls.length} sitemap URLs against ${BASE}\n`);

  const inbound = new Map(urls.map((u) => [new URL(u).pathname.replace(/\/+$/, '') || '/', 0]));
  const rows = [];
  const errors = [];
  const warnings = [];
  const seenTitles = new Map();

  for (const url of urls) {
    const path = new URL(url).pathname;
    const key = path.replace(/\/+$/, '') || '/';
    const res = await get(BASE + path);
    const row = { path, status: res.status, issues: [] };
    const err = (m) => { row.issues.push(`ERR ${m}`); errors.push(`${path}: ${m}`); };
    const warn = (m) => { row.issues.push(`warn ${m}`); warnings.push(`${path}: ${m}`); };

    if (res.status !== 200) {
      err(res.status >= 300 && res.status < 400 ? `redirects (${res.status} -> ${res.location})` : `HTTP ${res.status}`);
      rows.push(row);
      continue;
    }
    const a = analyse(res.body);
    Object.assign(row, { words: a.words, titleLen: a.title.length, descLen: a.description.length, h1: a.h1s, ld: a.jsonld.length, noindex: a.robots.includes('noindex') });

    // Root URL: "https://host" and "https://host/" are the same canonical.
    if (a.canonical.replace(/\/$/, '') !== url.replace(/\/$/, '')) err(`canonical "${a.canonical}" != URL`);
    if (a.h1s !== 1) err(`${a.h1s} <h1> tags (need exactly 1)`);
    if (a.title.length < 30 || a.title.length > 60) (a.title.length === 0 || a.title.length > 70 ? err : warn)(`title ${a.title.length} chars (30-60)`);
    if (a.description.length < 120 || a.description.length > 160) (a.description.length === 0 ? err : warn)(`meta description ${a.description.length} chars (120-160)`);
    if (a.jsonldErrors) err(`${a.jsonldErrors} JSON-LD block(s) failed to parse`);
    if (a.jsonld.length === 0) warn('no JSON-LD');
    for (const block of a.jsonld) {
      if (!block['@context'] || !block['@type']) err('JSON-LD block missing @context/@type');
    }
    if (a.words < MIN_WORDS.default) warn(`thin content: ${a.words} words`);
    if (a.robots.includes('noindex')) warn('noindex (excluded from index) but listed in sitemap');
    if (seenTitles.has(a.title)) warn(`duplicate title with ${seenTitles.get(a.title)}`);
    seenTitles.set(a.title, path);

    for (const l of a.links) {
      if (l !== key && inbound.has(l)) inbound.set(l, inbound.get(l) + 1);
    }
    rows.push(row);
  }

  for (const r of rows) r.inbound = inbound.get(r.path.replace(/\/+$/, '') || '/') ?? 0;
  for (const r of rows) {
    if (r.status === 200 && r.inbound === 0 && r.path !== '/') {
      r.issues.push('warn orphan: no internal links');
      warnings.push(`${r.path}: orphan page (0 internal links)`);
    }
  }

  console.log(`${pad('PATH', 56)}${pad('HTTP', 5)}${pad('WORDS', 6)}${pad('TITLE', 6)}${pad('DESC', 5)}${pad('H1', 3)}${pad('LD', 3)}${pad('IN', 4)}ISSUES`);
  console.log('-'.repeat(120));
  for (const r of rows) {
    console.log(
      `${pad(r.path, 56)}${pad(r.status, 5)}${pad(r.words ?? '-', 6)}${pad(r.titleLen ?? '-', 6)}${pad(r.descLen ?? '-', 5)}${pad(r.h1 ?? '-', 3)}${pad(r.ld ?? '-', 3)}${pad(r.inbound ?? '-', 4)}${r.issues.join('; ')}`,
    );
  }

  if (SHOW_LINKS) {
    console.log('\nInbound internal links (sitemap pages, fewest first):');
    [...rows].sort((a, b) => a.inbound - b.inbound).slice(0, 25).forEach((r) => console.log(`  ${pad(r.inbound, 4)}${r.path}`));
  }

  console.log(`\n${urls.length} URLs | ${errors.length} errors | ${warnings.length} warnings`);
  if (errors.length) {
    console.log('\nERRORS');
    errors.forEach((e) => console.log('  ' + e));
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});
