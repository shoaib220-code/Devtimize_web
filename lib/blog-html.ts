/** Small HTML helpers so every guide uses the same typography as the rest of the blog. */
export const lead = (t: string) => `<p class="text-xl text-text-secondary mb-12 leading-relaxed">${t}</p>`;
export const h2 = (t: string) => `<h2 class="font-display text-3xl font-bold text-text-primary mt-16 mb-6">${t}</h2>`;
export const p = (t: string) => `<p class="text-text-secondary mb-8 leading-relaxed">${t}</p>`;
export const ul = (items: string[]) => `<ul class="list-disc pl-6 text-text-secondary mb-8 space-y-3 leading-relaxed">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
export const ol = (items: string[]) => `<ol class="list-decimal pl-6 text-text-secondary mb-8 space-y-3 leading-relaxed">${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
export const a = (href: string, t: string) => `<a href="${href}" class="text-acid-cyan underline underline-offset-4">${t}</a>`;
export const cta = (title: string, text: string, href: string, label: string) =>
  `<div class="bg-acid-cyan/5 border border-acid-cyan/20 p-8 rounded-2xl my-16"><h3 class="font-display text-2xl font-bold text-text-primary mb-4">${title}</h3><p class="text-text-secondary mb-6 leading-relaxed">${text}</p><a href="${href}" class="inline-flex items-center gap-2 text-acid-cyan font-mono text-sm uppercase tracking-widest hover:gap-4 transition-all">${label} →</a></div>`;

/** Plain-text summary box near the top of a guide. */
export const glance = (rows: [string, string][]) =>
  `<div class="border border-bg-stroke bg-bg-surface rounded-2xl p-6 mb-12"><p class="font-mono text-[11px] uppercase tracking-[0.25em] text-acid-cyan mb-4">At a glance</p><dl>${rows
    .map(([k, v]) => `<div class="py-3 border-b border-bg-stroke last:border-0 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4"><dt class="font-semibold text-text-primary">${k}</dt><dd class="text-text-secondary leading-relaxed">${v}</dd></div>`)
    .join('')}</dl></div>`;

/** Comparison table; wraps so it scrolls on a phone. */
export const table = (headers: string[], rows: string[][], note?: string) =>
  `<div class="overflow-x-auto mb-8"><table class="w-full border-collapse text-sm min-w-[560px]"><thead><tr>${headers
    .map((h, i) => `<th class="text-left p-3 border border-bg-stroke font-display ${i === 0 ? 'bg-bg-base text-text-muted' : 'bg-bg-surface text-text-primary'}">${h}</th>`)
    .join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => `<td class="p-3 border border-bg-stroke align-top ${i === 0 ? 'font-semibold text-text-primary' : 'text-text-secondary'}">${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>${note ? `<p class="text-sm text-text-muted mt-3">${note}</p>` : ''}</div>`;
