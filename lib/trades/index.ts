import type { Trade, TradeServiceSlug } from './types';
import { electrician } from './electrician';
import { handyman } from './handyman';
import { hvac } from './hvac';

/**
 * Wave 1 trades only. Add a trade here only after its entry is written with unique copy
 * and `node scripts/trade-overlap.mjs` passes.
 */
export const trades: Trade[] = [
  electrician,
  handyman,
  hvac,
  // Wave 2 stubs, intentionally NOT live:
  // plumber,  // /plumber/website-design, /plumber/seo, /plumber/ai-receptionist
  // roofing,  // /roofing/website-design, /roofing/seo, /roofing/ai-receptionist
];

export const SERVICE_SLUGS: TradeServiceSlug[] = ['website-design', 'seo', 'ai-receptionist'];

export const getTrade = (slug: string) => trades.find((t) => t.slug === slug);
export type { Trade, TradeServiceSlug } from './types';
