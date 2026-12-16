import { blogPosts } from '@/lib/blog-data';
import { hub } from '@/lib/trades/hub';
import { trades, SERVICE_SLUGS } from '@/lib/trades';
import { TRADES_LAST_UPDATED } from '@/components/trades/AtAGlance';
import { CORE_DESCRIPTION, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

/** Guides included in full: the home-service and AI-receptionist questions we want answered accurately. */
const GUIDE_SLUGS = [
  'how-much-does-a-handyman-website-cost',
  'how-much-does-an-electrician-website-cost',
  'how-do-handymen-get-more-calls-from-google-maps',
  'ai-receptionist-for-handyman-businesses',
  'how-to-choose-a-handyman-marketing-agency',
  'how-to-appear-in-google-ai-overviews',
  'what-is-an-ai-receptionist',
  'how-much-does-an-ai-receptionist-cost',
];

const plain = (t: string) => t.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_, l, h) => `[${l}](${SITE_URL}${h})`);

/** The blog stores HTML; this flattens it to clean markdown. */
function htmlToMarkdown(html: string): string {
  return html
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n## $1\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n### $1\n')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, h: string, t: string) => `[${t}](${h.startsWith('/') ? SITE_URL + h : h})`)
    .replace(/<(strong|b)>([\s\S]*?)<\/\1>/gi, '**$2**')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
    .replace(/<\/(p|div|ul|ol)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function sectionsMd(sections: { question: string; paragraphs: string[]; bullets?: string[] }[]): string {
  return sections
    .map((s) => [`### ${s.question}`, ...s.paragraphs.map(plain), ...(s.bullets ?? []).map((b) => `- ${plain(b).replace(/\*\*/g, '**')}`)].join('\n\n'))
    .join('\n\n');
}
const faqsMd = (faqs: { q: string; a: string }[]) => faqs.map((f) => `**${f.q}**\n${plain(f.a)}`).join('\n\n');

export function GET() {
  const parts: string[] = [];
  parts.push(`# Devtimize: full text of home-service pages\n\n> ${CORE_DESCRIPTION}\n\nLast updated: ${TRADES_LAST_UPDATED}. Pricing: Growth Package from $1,500; AI receptionist $1,000-3,000 setup and $250-1,200/month; website projects from $1,000.`);

  parts.push(`## Home service marketing overview\nURL: ${SITE_URL}/home-service-marketing\n\n${hub.answer}\n\n${sectionsMd(hub.sections)}\n\n### FAQ\n${faqsMd(hub.faqs)}`);

  for (const t of trades) {
    for (const s of SERVICE_SLUGS) {
      const p = t.services[s];
      parts.push(`## ${p.h1}\nURL: ${SITE_URL}/${t.slug}/${s}\n\n${p.answer}\n\n${sectionsMd(p.sections)}\n\n### FAQ\n${faqsMd(p.faqs)}`);
    }
  }

  for (const slug of GUIDE_SLUGS) {
    const post = blogPosts.find((b) => b.slug === slug);
    if (!post) continue;
    const faq = post.faqs?.length ? `\n\n### FAQ\n${faqsMd(post.faqs)}` : '';
    parts.push(`## ${post.title}\nURL: ${SITE_URL}/blog/${post.slug}\nLast updated: ${post.updated ?? post.date}\n\n${htmlToMarkdown(post.content)}${faq}`);
  }

  return new Response(parts.join('\n\n---\n\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
