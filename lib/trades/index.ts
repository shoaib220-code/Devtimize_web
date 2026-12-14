import type { Trade, TradeServiceSlug } from './types';
import { electrician } from './electrician';
import { handyman } from './handyman';

/**
 * Wave 1 trades only. Add a trade here only after its entry is written with unique copy
 * and `node scripts/trade-overlap.mjs` passes.
 */
export const trades: Trade[] = [
  electrician,
  handyman,
  // Wave 2 stubs, intentionally NOT live:
  // hvac,     // /hvac/website-design, /hvac/seo, /hvac/ai-receptionist
  // plumber,  // /plumber/website-design, /plumber/seo, /plumber/ai-receptionist
  // roofing,  // /roofing/website-design, /roofing/seo, /roofing/ai-receptionist
];

export const SERVICE_SLUGS: TradeServiceSlug[] = ['website-design', 'seo', 'ai-receptionist'];

export const getTrade = (slug: string) => trades.find((t) => t.slug === slug);
export type { Trade, TradeServiceSlug } from './types';
