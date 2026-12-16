// Tells Bing (and other IndexNow engines) which URLs exist, so ChatGPT search and Copilot see new pages quickly.
// Runs after a production build on Vercel; does nothing locally or on preview deploys.
// Usage: node scripts/indexnow.mjs [--force]
import fs from 'node:fs';

const HOST = 'www.devtimize.com';
const KEY = 'aeeeadaa930ca3b537a1e1e925607e73'; // public by design: the same value is served at /<key>.txt

const force = process.argv.includes('--force');
if (!force && process.env.VERCEL_ENV !== 'production') {
  console.log('[indexnow] skipped (not a production deploy)');
  process.exit(0);
}

try {
  // Prefer the sitemap from this build (the new deploy is not live yet while the build runs).
  const built = ['.next/server/app/sitemap.xml.body', '.next/server/app/sitemap.xml/route.body'].find((p) => fs.existsSync(p));
  const xml = built ? fs.readFileSync(built, 'utf8') : await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urls.length === 0) { console.log('[indexnow] no URLs found in sitemap'); process.exit(0); }
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
  });
  console.log(`[indexnow] submitted ${urls.length} URLs, status ${res.status}`);
} catch (e) {
  // Never fail a deploy because of a ping.
  console.log('[indexnow] failed, ignoring:', e?.message ?? e);
}
