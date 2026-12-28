import type { SiteLink } from '@/lib/related-links';

/**
 * Data structure for the multi-trade page system.
 *
 * One `Trade` entry drives these routes (one template, unique content per trade):
 *   /[trade]                  trade home: pains, call patterns, what customers search, proof, links to the 3 services
 *   /[trade]/website-design
 *   /[trade]/seo
 *   /[trade]/ai-receptionist
 *
 * RULES (enforced by scripts/trade-overlap.mjs, which fails the build above 30% shared text):
 *  - Every paragraph, bullet, FAQ and meta field is written per trade. Nothing is reused across trades.
 *  - The template supplies layout and headings structure only, never body copy.
 *  - No invented testimonials, stats, client names or results. Use {{PLACEHOLDER}} tokens (see `placeholders`).
 *  - A `case-study` proof may only restate facts already published on the site.
 *  - Question-first: each section's first sentence must directly answer its heading (`question`).
 */

export type TradeServiceSlug = 'website-design' | 'seo' | 'ai-receptionist';

export interface QA {
  q: string;
  a: string;
}

export interface TradeSection {
  /** Rendered as an H2. Phrase it as the question a customer would type or ask. */
  question: string;
  /** The first sentence of the first paragraph must answer `question` directly. Markdown links allowed. */
  paragraphs: string[];
  bullets?: string[];
  /** Numbered list, e.g. a plan or checklist. */
  steps?: { title: string; text: string }[];
}

export interface TradeServicePage {
  /** Date the page copy last changed; defaults to the shared trade date. */
  updated?: string;
  /** 60 characters or fewer. */
  metaTitle: string;
  /** 155 characters or fewer. */
  metaDescription: string;
  h1: string;
  kicker: string;
  /** 40-70 words directly under the H1: the answer a search engine or AI assistant can quote. */
  answer: string;
  sections: TradeSection[];
  /** 5-6 trade-specific questions. Also emitted as FAQPage JSON-LD. */
  faqs: QA[];
  /** Optional comparison table (general market ranges, no competitors named). */
  table?: { heading: string; intro: string; headers: string[]; rows: string[][]; note: string };
  /** Optional 'what you get with Devtimize' block. */
  whatYouGet?: { heading: string; intro: string; bullets: string[] };
  cta: { heading: string; text: string; label: string };
}

export interface TradeProof {
  /** 'case-study' restates only facts already live on the site. 'placeholder' shows a clearly marked slot. */
  kind: 'case-study' | 'placeholder';
  caseStudy?: { title: string; href: string; summary: string };
  /** Token such as {{ELECTRICIAN_TESTIMONIAL_1}}. Rendered as a visible, marked slot until replaced with a real quote. */
  testimonialPlaceholder: string;
  /** Optional second slot, shown when there is no published case study for this trade yet. */
  caseStudyPlaceholder?: string;
}

export interface Trade {
  /** Date this trade's copy was written or last changed; defaults to the shared trade date. */
  updated?: string;
  slug: string;
  /** Singular, for headings: "Electrician". */
  name: string;
  /** Plural, for hub cards: "Electricians". */
  plural: string;
  /** Trade-home page (/[trade]) meta and opening. */
  home: { metaTitle: string; metaDescription: string; h1: string; answer: string };
  /** Hub-page card copy. Unique per trade. */
  hub: { blurb: string; callPattern: string };
  /** Trade-home page: what costs this trade work online. 3-4 items. */
  painPoints: { title: string; desc: string }[];
  /** How the phone actually rings for this trade. */
  callPatterns: { emergencies: string; seasonality: string; afterHours: string };
  /** What this trade's customers type into Google. Shown on the trade home page. */
  customerSearches: string[];
  proof: TradeProof;
  services: Record<TradeServiceSlug, TradeServicePage>;
  /** Extra internal links (case study, guides). Up/across links are added by the template. */
  related: SiteLink[];
}
